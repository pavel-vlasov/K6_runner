"""Client side of password pairing. Bind this service to loopback only."""

import http.client
import json
import os
import re
import secrets
import socket
import ssl
import tempfile
import threading
import time
from pathlib import Path
from urllib.parse import urlsplit

import opaque_ke_py as opaque
from cryptography.fernet import InvalidToken
from runner.pair_wire import (
    API_PATH,
    MAX_WIRE,
    PREFIX,
    Boxes,
    pack,
    peer_pin,
    seal,
    unseal,
)


class BridgeError(Exception):
    def __init__(self, status, message, **extra):
        super().__init__(message)
        self.status = status
        self.payload = {"detail": message, **extra}


def address(value):
    if not isinstance(value, str) or len(value) > 2048:
        raise ValueError("Некорректный адрес runner")
    url = urlsplit(value)
    if (
        url.scheme != "https"
        or not url.hostname
        or url.username is not None
        or url.password is not None
        or url.path not in ("", "/")
        or url.query
        or url.fragment
    ):
        raise ValueError("Укажите HTTPS-адрес runner без пути")
    host = url.hostname.encode("idna").decode("ascii").lower()
    if not re.fullmatch(r"[a-z0-9.:-]+", host):
        raise ValueError("Некорректное имя runner")
    port = url.port or 443
    return (
        "https://"
        + ("[" + host + "]" if ":" in host else host)
        + (f":{port}" if port != 443 else "")
    )


class Remote:
    def __init__(self, url, origin, *, container=False):
        endpoint = urlsplit(url)
        self.host, self.port, self.origin = (
            endpoint.hostname,
            endpoint.port or 443,
            origin,
        )
        # Keep the user's URL as the pin key, but dial the host from Docker.
        if container and self.host in {"localhost", "127.0.0.1", "::1"}:
            self.host = "host.docker.internal"
        self.context = ssl.create_default_context()
        self.outer_pin = None
        self.verified = True

    def connect(self):
        conn = http.client.HTTPSConnection(
            self.host, self.port, context=self.context, timeout=20
        )
        try:
            conn.connect()
            return conn
        except BaseException:
            conn.close()
            raise

    def dial(self, action):
        destination = f"{self.host}:{self.port}"
        try:
            try:
                return self.connect()
            except ssl.SSLCertVerificationError:
                if action != "start" or self.outer_pin is not None:
                    raise
                # Only the initial OPAQUE exchange may start without a trusted CA.
                # Link checks the authenticated server key before allowing API calls.
                self.verified = False
                self.context = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
                self.context.check_hostname = False
                self.context.verify_mode = ssl.CERT_NONE
                return self.connect()
        except socket.gaierror as exc:
            raise BridgeError(502, f"Не удалось определить IP для {self.host}. Проверьте имя и DNS.") from exc
        except ConnectionRefusedError as exc:
            tip = " Для стандартного порта укажите :8443." if self.port == 443 else ""
            raise BridgeError(502, f"{destination} отклонил соединение. Проверьте статус runner и публикацию порта.{tip}") from exc
        except TimeoutError as exc:
            raise BridgeError(504, f"{destination} не ответил за 20 секунд. Проверьте маршрут и доступ к порту.") from exc
        except ssl.SSLError as exc:
            raise BridgeError(502, f"Ошибка TLS на {destination}. Проверьте HTTPS-порт раннера или туннеля.") from exc
        except OSError as exc:
            raise BridgeError(502, f"Сеть недоступна для {destination}. Проверьте адрес и маршрут до раннера.") from exc

    def post(self, action, body, channel=None):
        conn = self.dial(action)
        try:
            current = peer_pin(conn.sock.getpeercert(binary_form=True))
            if self.outer_pin is None:
                self.outer_pin = current
            elif current != self.outer_pin and not self.verified:
                raise BridgeError(
                    403, "TLS-ключ изменился во время соединения. Повторите сопряжение."
                )
            headers = {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "User-Agent": "k6-run-console-pair/1",
                "Origin": self.origin,
            }
            if channel:
                headers["X-K6-Pair"] = channel
            conn.request("POST", PREFIX + action, pack(body), headers)
            reply = conn.getresponse()
            data = reply.read(MAX_WIRE + 1)
            if len(data) > MAX_WIRE:
                raise BridgeError(502, "Ответ runner слишком велик")
            if reply.status != 200:
                messages = {
                    401: "Повторите вход на runner.",
                    403: f"Runner отклонил адрес PWA. Добавьте {self.origin} в RUNNER_PWA_ORIGINS и пересоздайте runner.",
                    404: "Обновите runner до версии с сопряжением.",
                    409: "На нативном runner один раз выполните python -m runner password set.",
                    429: "Слишком много попыток. Повторите позже.",
                }
                raise BridgeError(
                    reply.status if reply.status in messages else 502,
                    messages.get(reply.status, "Ошибка сопряжения на runner"),
                )
            if reply.headers.get_content_type() == "text/html":
                raise BridgeError(502, "По этому адресу получена другая страница. Проверьте порт раннера и адрес туннеля.")
            return json.loads(data)
        finally:
            conn.close()


class Link:
    def __init__(self, remote, password):
        self.remote = remote
        self.lock = threading.Lock()
        self.seq = 0
        secret = password.encode()
        start = opaque.client_login_start(secret)
        reply = remote.post("start", {"message": bytes(start.get_message()).hex()})
        try:
            finish = opaque.client_login_finish(
                secret, start.get_state(), bytes.fromhex(reply["message"])
            )
        except ValueError:
            raise BridgeError(
                401, "Неверный пароль или runner не подтвердил свою подлинность."
            )
        self.ident = reply["id"]
        self.boxes = Boxes(finish.get_session_key())
        done = remote.post(
            "finish", {"id": self.ident, "message": bytes(finish.get_message()).hex()}
        )
        try:
            proof = unseal(self.boxes.response, done["box"])
        except (InvalidToken, KeyError, ValueError, TypeError) as exc:
            raise BridgeError(
                403, "Подлинность подтверждения runner не установлена."
            ) from exc
        self.lifetime = int(proof["lifetime"])
        self.pin = proof["identity"]
        if (
            proof["id"] != self.ident
            or proof["seq"] != 0
            or not re.fullmatch(r"[a-f0-9]{64}", self.pin)
        ):
            raise BridgeError(403, "Неверное подтверждение ключа runner.")
        # An untrusted TLS endpoint must prove it holds this exact key.
        # Only a PKI-validated tunnel may terminate TLS on a different key.
        if not remote.verified and self.pin != remote.outer_pin:
            raise BridgeError(
                403, "TLS-ключ узла отличается от ключа, подтверждённого паролем."
            )

    def call(self, msg):
        if not API_PATH.fullmatch(msg["path"]) or msg["method"] not in (
            "POST",
            "GET",
            "PATCH",
            "DELETE",
        ):
            raise ValueError("Недопустимый путь API")
        with self.lock:
            self.seq += 1
            seq = self.seq
        box = seal(self.boxes.request, {**msg, "seq": seq})
        response = self.remote.post("exchange", {"box": box}, self.ident)
        result = unseal(self.boxes.response, response["box"])
        if result["seq"] != seq:
            raise BridgeError(502, "Ответ относится к другой операции")
        return result["status"], result["body"]


class Bridge:
    def __init__(self, state, *, container=False):
        self.state = Path(state)
        self.container = container
        self.lock = threading.Lock()
        self.links = {}

    def record(self, url, previous, pin, replace):
        with self.lock:
            self.state.mkdir(mode=0o700, parents=True, exist_ok=True)
            path = self.state / "pins.json"
            try:
                pins = json.loads(path.read_bytes())
            except FileNotFoundError:
                pins = {}
            if previous and pins.get(previous) != pin:
                raise BridgeError(
                    409, "Новый адрес принадлежит другому runner. Перенос отменён."
                )
            old = pins.get(url)
            if old and old != pin and replace != [old, pin]:
                raise BridgeError(
                    409,
                    "Ключ этого runner изменился. Подтвердите повторное сопряжение, если вы меняли ключ или пересоздавали том.",
                    changed=[old, pin],
                )
            if old == pin:
                return
            pins[url] = pin
            fd, tmp = tempfile.mkstemp(dir=self.state)
            try:
                with os.fdopen(fd, "wb") as stream:
                    stream.write(pack(pins))
                os.replace(tmp, path)
            finally:
                Path(tmp).unlink(missing_ok=True)

    def request(self, route, data, origin):
        if route == "/bridge/pair":
            url = address(data["url"])
            previous = address(data["previous"]) if data.get("previous") else None
            password = data["password"]
            if not isinstance(password, str) or not 1 <= len(password) <= 8192:
                raise ValueError("Введите пароль")
            link = Link(Remote(url, origin, container=self.container), password)
            try:
                self.record(url, previous, link.pin, data.get("replace"))
            except OSError as exc:
                raise BridgeError(500, "Не удалось сохранить ключ раннера. Проверьте права на каталог ключей PWA.") from exc
            handle = secrets.token_urlsafe(32)
            with self.lock:
                now = time.monotonic()
                self.links = {k: v for k, v in self.links.items() if v[1] > now}
                if len(self.links) >= 512:
                    raise BridgeError(429, "Достигнут лимит локальных соединений")
                self.links[handle] = (link, now + link.lifetime)
            return 200, {"handle": handle, "identity": link.pin}
        with self.lock:
            entry = self.links.get(data.get("handle"))
        if not entry or entry[1] <= time.monotonic():
            raise BridgeError(401, "Локальная сессия завершена. Войдите снова.")
        if route == "/bridge/close":
            with self.lock:
                self.links.pop(data["handle"], None)
            try:
                entry[0].call({"method": "POST", "path": "/pair-close"})
            except (
                BridgeError,
                OSError,
                http.client.HTTPException,
                InvalidToken,
                ValueError,
                KeyError,
            ):
                pass  # The remote session may already be gone after logout/restart.
            return 204, None
        if route != "/bridge/call":
            raise BridgeError(404, "Неизвестная операция")
        msg = {
            k: data[k] for k in ("path", "method", "key", "token", "body") if k in data
        }
        try:
            return entry[0].call(msg)
        except (InvalidToken, KeyError) as exc:
            raise BridgeError(502, "Подлинность ответа runner не подтверждена") from exc
