"""Password pairing. Only authenticated records reach the ordinary API dispatcher."""

import asyncio
import re
import secrets
import time
from dataclasses import dataclass

import httpx
import opaque_ke_py as opaque
from cryptography.fernet import InvalidToken
from fastapi import HTTPException, Request

from .pair_wire import API_PATH, MAX_WIRE, PREFIX, USERNAME, Boxes, seal, unseal


@dataclass
class Channel:
    boxes: Boxes
    expires: float
    phc: str
    highest: int = 0
    seen: int = 0

    def accept(self, seq):
        # A bounded window permits concurrent requests arriving out of order.
        if type(seq) is not int or not 1 <= seq < 2**53 or seq <= self.highest - 128:
            return False
        if seq > self.highest:
            distance = min(seq - self.highest, 128)
            self.seen = (self.seen << distance) & ((1 << 128) - 1)
            self.highest = seq
        bit = 1 << (self.highest - seq)
        if self.seen & bit:
            return False
        self.seen |= bit
        return True


def install_pairing(app, cfg, identity, get_creds, read_body, charge, success):
    pending, channels = {}, {}
    pool = asyncio.Semaphore(2)

    def expire():
        now = time.monotonic()
        for key in [k for k, item in pending.items() if item[0] <= now]:
            del pending[key]
        for key in [k for k, item in channels.items() if item.expires <= now]:
            del channels[key]

    @app.post(PREFIX + "start")
    async def start(req: Request):
        obj = await read_body(req, 2048)
        expire()
        record = get_creds()
        if not record.get("pair"):
            raise HTTPException(
                409,
                "На нативном runner один раз выполните python -m runner password set.",
            )
        attempt = charge(req)
        if len(pending) >= 128:
            raise HTTPException(429, "Много незавершённых сопряжений")
        try:
            setup = opaque.ServerSetupData.from_bytes(
                bytes.fromhex(record["pair"]["setup"])
            )
            async with pool:
                reply = await asyncio.to_thread(
                    opaque.server_login_start,
                    setup,
                    bytes.fromhex(record["pair"]["record"]),
                    bytes.fromhex(obj["message"]),
                    USERNAME,
                )
        except (ValueError, KeyError, TypeError):
            raise HTTPException(400, "Недопустимое сообщение сопряжения")
        ident = secrets.token_urlsafe(32)
        pending[ident] = (
            time.monotonic() + 45,
            record["phc"],
            reply.get_state(),
            attempt,
        )
        return {"id": ident, "message": bytes(reply.get_message()).hex()}

    @app.post(PREFIX + "finish")
    async def finish(req: Request):
        obj = await read_body(req, 2048)
        expire()
        item = pending.pop(str(obj.get("id")), None)
        if not item or item[1] != get_creds()["phc"]:
            raise HTTPException(401, "Повторите сопряжение")
        try:
            result = opaque.server_login_finish(item[2], bytes.fromhex(obj["message"]))
        except (KeyError, ValueError, TypeError):
            raise HTTPException(401, "Сопряжение отклонено")
        if len(channels) >= 1024:
            raise HTTPException(429, "Достигнут лимит каналов сопряжения")
        success(item[3])
        boxes = Boxes(result.get_session_key())
        channels[obj["id"]] = Channel(boxes, time.monotonic() + 90, item[1])
        return {
            "box": seal(
                boxes.response,
                {
                    "id": obj["id"],
                    "identity": identity,
                    "seq": 0,
                    "lifetime": cfg["sessionHours"] * 3600,
                },
            )
        }

    @app.post(PREFIX + "exchange")
    async def exchange(req: Request):
        ident = req.headers.get("x-k6-pair", "")
        channel = channels.get(ident)
        if (
            not channel
            or channel.expires <= time.monotonic()
            or channel.phc != get_creds()["phc"]
        ):
            channels.pop(ident, None)
            raise HTTPException(401, "Срок сопряжения истёк. Войдите снова.")
        envelope = await read_body(req, MAX_WIRE)
        try:
            msg = unseal(channel.boxes.request, envelope["box"])
            seq, path, method = msg["seq"], msg["path"], msg["method"]
            if (
                not isinstance(path, str)
                or not API_PATH.fullmatch(path)
                or method not in ("GET", "POST", "PATCH", "DELETE")
            ):
                raise ValueError()
            if not channel.accept(seq):
                raise ValueError()
        except (ValueError, TypeError, KeyError, InvalidToken):
            raise HTTPException(400, "Неверное или повторное сообщение канала")

        if path == "/pair-close" and method == "POST":
            channels.pop(ident, None)
            return {
                "box": seal(
                    channel.boxes.response, {"seq": seq, "status": 204, "body": None}
                )
            }

        async def paired_app(scope, receive, send):
            scope["k6.pair.phc"] = channel.phc
            await app(scope, receive, send)

        headers = {}
        for field, name in (("token", "Authorization"), ("key", "Idempotency-Key")):
            value = msg.get(field)
            if value is not None:
                if not isinstance(value, str) or not re.fullmatch(
                    r"[!-~]{1,256}", value
                ):
                    raise HTTPException(400, "Недопустимый заголовок")
                headers[name] = ("Bearer " if field == "token" else "") + value
        async with httpx.AsyncClient(
            transport=httpx.ASGITransport(app=paired_app), base_url="https://runner"
        ) as api:
            response = await api.request(
                method, "/api/v1" + path, headers=headers, json=msg.get("body")
            )
        payload = response.json() if response.content else None
        box = seal(
            channel.boxes.response,
            {"seq": seq, "status": response.status_code, "body": payload},
        )
        if path == "/auth/login" and response.status_code == 200:
            channel.expires = time.monotonic() + cfg["sessionHours"] * 3600
        if path == "/auth/logout" and response.status_code == 204:
            channels.pop(ident, None)
        return {"box": box}
