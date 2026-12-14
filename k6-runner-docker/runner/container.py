"""Entrypoint for the Linux Compose deployment. All operator inputs are external."""

import fcntl
import ipaddress
import os
import shutil
import sys
import tempfile
from contextlib import contextmanager
from pathlib import Path

from cryptography.hazmat.primitives import serialization

from .api import serve_https
from .engine import version
from .security import issue_certificate, origin, set_password


def positive(env, name, default):
    value = int(env.get(name, str(default)))
    if value < 1:
        raise ValueError(f"{name} должно быть положительным целым")
    return value


def origins(value, name):
    entries = [part.strip() for part in value.split(",")]
    if not all(entries):
        raise ValueError(f"Укажите список origin в {name}")
    return list(dict.fromkeys(origin(entry) for entry in entries))


def settings(env):
    return {
        "host": "0.0.0.0",
        "port": 8443,
        "k6": "k6",
        "slots": positive(env, "RUNNER_SLOTS", 4),
        "maxVUs": positive(env, "RUNNER_MAX_VUS", 250),
        "logBudgetMiB": positive(env, "RUNNER_LOG_MIB", 256),
        "stopTimeout": positive(env, "RUNNER_STOP_TIMEOUT", 10),
        "sessionHours": positive(env, "RUNNER_SESSION_HOURS", 8),
        "targetOrigins": origins(
            env.get("RUNNER_TARGET_ORIGINS", ""), "RUNNER_TARGET_ORIGINS"
        ),
        "origins": origins(
            env.get(
                "RUNNER_PWA_ORIGINS", "http://127.0.0.1:8780,http://localhost:8780"
            ),
            "RUNNER_PWA_ORIGINS",
        ),
    }


def certificate_paths(env, state, scratch):
    external_cert = env.get("RUNNER_TLS_CERT_FILE")
    external_key = env.get("RUNNER_TLS_KEY_FILE")
    if external_cert or external_key:
        if not (external_cert and external_key):
            raise ValueError(
                "Укажите одновременно RUNNER_TLS_CERT_FILE и RUNNER_TLS_KEY_FILE"
            )
        return Path(external_cert), Path(external_key)
    address = ipaddress.ip_address(env.get("RUNNER_PUBLIC_IP", "127.0.0.1"))
    generation = positive(env, "RUNNER_TLS_GENERATION", 1)
    state.mkdir(mode=0o700, parents=True, exist_ok=True)
    bundle = state / f"tls-{address.packed.hex()}-{generation}"
    with (state / "tls.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        if not bundle.exists():
            staging = Path(tempfile.mkdtemp(prefix=".creating-", dir=state))
            try:
                # Preserve the pairing identity when issuing for another IP.
                # A bumped generation explicitly starts a new identity.
                candidates = sorted(state.glob(f"tls-*-{generation}/server.key"))
                keys = {p.read_bytes() for p in candidates}
                if len(keys) > 1:
                    raise ValueError(
                        "В томе несколько прежних ключей. Для сопряжения оставьте RUNNER_PUBLIC_IP ранее выбранного runner."
                    )
                key = (
                    serialization.load_pem_private_key(keys.pop(), None)
                    if keys
                    else None
                )
                issue_certificate(staging, str(address), key)
                staging.rename(bundle)
            finally:
                if staging.exists():
                    shutil.rmtree(staging)
    shutil.copyfile(bundle / "runner-ca.crt", scratch / "runner-ca.crt")
    return bundle / "server.crt", bundle / "server.key"


@contextmanager
def runtime(env, state, scratch):
    cfg = settings(env)
    if version(cfg["k6"]) != "1.8.0":
        raise ValueError("Контейнер требует k6 v1.8.0")
    secret = Path(env.get("RUNNER_PASSWORD_FILE", "/run/secrets/runner_password"))
    if not secret.is_file():
        raise ValueError(
            f"Для пароля нужен обычный файл. По пути {secret} "
            + ("подключена папка. " if secret.is_dir() else "файл отсутствует. ")
            + "Проверьте RUNNER_PASSWORD_SOURCE в .env на хосте. "
            "Для стандартного пути запустите Start-Runner.cmd на Windows "
            "или bash docker/setup.sh на Linux и пересоздайте сервис runner."
        )
    password = secret.read_text(encoding="utf-8-sig").removesuffix("\n")
    if "\n" in password or "\r" in password:
        raise ValueError("Пароль должен занимать одну строку UTF-8")
    with tempfile.TemporaryDirectory(prefix="runner-auth-", dir=scratch) as tmp:
        auth = Path(tmp)
        set_password(auth, password)
        del password
        cert, key = certificate_paths(env, state, scratch)
        yield auth, cfg, cert, key


def main():
    try:
        with runtime(os.environ, Path("/var/lib/k6-runner"), Path("/tmp")) as (
            auth,
            cfg,
            cert,
            key,
        ):
            serve_https(auth, cfg, cert, key)
    except (OSError, ValueError) as exc:
        sys.exit(f"Ошибка конфигурации Docker runner: {exc}")


if __name__ == "__main__":
    main()
