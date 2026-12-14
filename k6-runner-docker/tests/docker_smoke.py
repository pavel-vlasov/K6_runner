"""Compose acceptance test. Uses a unique project, a temporary secret and a private demo API."""

import base64
import json
import os
import secrets
import socket
import ssl
import subprocess
import tempfile
import time
import uuid
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import HTTPSHandler, ProxyHandler, Request, build_opener

ROOT = Path(__file__).resolve().parents[1]


class Client:
    def __init__(self, port, ca):
        self.base = f"https://127.0.0.1:{port}/api/v1"
        self.http = build_opener(
            ProxyHandler({}),
            HTTPSHandler(context=ssl.create_default_context(cafile=str(ca))),
        )

    def request(
        self, path, method="GET", body=None, token=None, key=None, expected=200
    ):
        headers = {}
        if token:
            headers["Authorization"] = "Bearer " + token
        if key:
            headers["Idempotency-Key"] = key
        if body is not None:
            headers["Content-Type"] = "application/json"
        req = Request(
            self.base + path,
            data=json.dumps(body).encode() if body is not None else None,
            headers=headers,
            method=method,
        )
        try:
            res = self.http.open(req, timeout=8)
        except HTTPError as exc:
            res = exc
        with res:
            assert res.status == expected, (method, path, res.status, res.read()[:200])
            return json.loads(res.read())

    def login(self, password):
        return self.request("/auth/login", "POST", {"password": password})[
            "accessToken"
        ]


def check_authorization(client, password, target):
    owner = client.login(password)
    spec = {
        "name": "Authorization",
        "load": {"executor": "shared-iterations", "iterations": 1, "vus": 1},
        "setupAuth": {
            "enabled": True,
            "request": {"method": "POST", "url": target + "/oauth/token"},
        },
        "requests": [
            {"name": "Automatic OAuth", "url": target + "/items"},
            {
                "name": "Manual header",
                "url": target + "/items",
                "headers": [{"key": "Authorization", "value": "Bearer demo-local-token"}],
                "auth": {"mode": "basic", "user": "unused", "password": "unused"},
            },
            {
                "name": "Manual token",
                "url": target + "/items",
                "auth": {"mode": "bearer", "token": "demo-local-token"},
            },
        ],
        "logging": "all",
    }
    run = client.request("/runs", "POST", spec, owner, "compose-auth-001", 202)
    for _ in range(60):
        result = client.request("/runs", token=owner)["runs"][0]
        if result["end"] is not None:
            break
        time.sleep(0.1)
    assert result["state"] == "finished" and result["httpCounts"]["2xx"] == 3
    chunks = client.request("/runs/" + run["id"] + "/output?limit=128", token=owner)["chunks"]
    log = b"".join(base64.b64decode(row["payload"]) for row in chunks)
    assert b"demo-local-token" not in log
    for source in (b"manual", b"bearer", b"oauth"):
        assert b"auth=" + source + b" header=match" in log


def check_http_log(client, password, target):
    owner = client.login(password)
    spec = {
        "name": "Full HTTP",
        "logging": "full",
        "load": {"executor": "shared-iterations", "iterations": 2, "vus": 2},
        "requests": [
            {
                "name": "Default Host",
                "method": "POST",
                "url": target + "/items?q=1",
                "body": {"mode": "json", "text": '{"order":42}'},
            },
            {
                "name": "Override Host",
                "url": target + "/health",
                "headers": [{"key": "Host", "value": "orders.example.test"}],
            },
        ],
    }
    run = client.request("/runs", "POST", spec, owner, "compose-debug-001", 202)
    for _ in range(80):
        result = client.request("/runs", token=owner)["runs"][0]
        if result["end"] is not None:
            break
        time.sleep(0.1)
    assert result["state"] == "finished" and result["httpCounts"]["4xx"] == 2
    path = "/runs/" + run["id"] + "/output?limit=128"
    client.request(path, token=client.login(password), expected=404)
    chunks = client.request(path, token=owner)["chunks"]
    log = b"".join(base64.b64decode(row["payload"]) for row in chunks if row["stream"] == "stderr")
    assert log.count(b"request_id=") == 8 and b"HTTP_BODY " not in log
    for host in (target.split("://")[1], "orders.example.test"):
        assert log.count(f"\nHost: {host}\n".encode()) == 2
        assert log.count(f"\nX-Received-Host: {host}\n".encode()) == 2
    for marker in (b"POST /items?q=1", b'{"order":42}', b'{"error": "unauthorized"}'):
        assert log.count(marker) == 2


def exercise(client, password, target):
    check_authorization(client, password, target)
    check_http_log(client, password, target)
    alice, bob = client.login(password), client.login(password)
    health = client.request("/health", token=alice)
    assert health["k6Version"] == "1.8.0" and health["slots"] == 2
    assert client.request("/capabilities", token=alice)["targetOrigins"] == [target]
    spec = {
        "name": "Compose smoke",
        "load": {
            "executor": "constant-arrival-rate",
            "rate": 1,
            "timeUnit": "1s",
            "duration": "2m",
            "preAllocatedVUs": 1,
            "maxVUs": 1,
        },
        "requests": [{"name": "demo", "url": target + "/health"}],
        "logging": "all",
    }
    runtime = {
        "webDashboard": False,
        "noConnectionReuse": True,
        "discardResponseBodies": True,
        "quiet": True,
        "insecureSkipTLSVerify": False,
    }
    ids = [
        client.request("/runs", "POST", body, user, "compose-start-001", 202)["runId"]
        for user, body in ((alice, {**spec, "runtime": runtime}), (bob, spec))
    ]
    assert len(set(ids)) == 2
    for user, rid in zip((alice, bob), ids):
        for _ in range(60):
            rows = client.request("/runs", token=user)["runs"]
            assert len(rows) == 1 and rows[0]["id"] == rid
            assert rows[0]["webDashboard"] == (user == bob)
            if rows[0]["state"] == "running":
                break
            assert rows[0]["state"] == "starting", rows[0]["state"]
            time.sleep(0.2)
        else:
            raise AssertionError("k6 did not start")
    client.request("/runs/" + ids[0] + "/stop", "POST", token=bob, expected=404)
    client.request("/runs/" + ids[0] + "/dashboard", token=alice, expected=404)
    copied = client.request("/runs/" + ids[0] + "/copy", token=alice)
    assert copied["runtime"] == runtime

    for _ in range(40):
        chunks = client.request("/runs/" + ids[0] + "/output", token=alice)["chunks"]
        current = client.request("/runs", token=alice)["runs"][0]
        if current["httpCounts"]["2xx"] > 0 and b"status=200" in b"".join(
            base64.b64decode(row["payload"]) for row in chunks
        ):
            break
        time.sleep(0.2)
    else:
        raise AssertionError("No successful call to the demo API")
    client.request("/runs/" + ids[0] + "/stop", "POST", token=alice, expected=202)
    assert client.request("/runs", token=bob)["runs"][0]["state"] == "running"
    return health["instanceId"]


def main():
    project = "k6-smoke-" + uuid.uuid4().hex[:10]
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    with tempfile.TemporaryDirectory() as directory:
        tmp = Path(directory)
        secret = tmp / "secret.txt"
        envfile = tmp / "config.env"
        target = "http://demo-api:8090"
        pw = secrets.token_urlsafe(22)

        def configure(slots, password):
            secret.write_text(password, encoding="utf-8")
            secret.chmod(0o644)
            envfile.write_text(
                f"RUNNER_PUBLIC_IP=127.0.0.1\nRUNNER_BIND_IP=127.0.0.1\nRUNNER_PUBLISHED_PORT={port}\nRUNNER_SLOTS={slots}\nRUNNER_TARGET_ORIGINS={target}\nRUNNER_PASSWORD_SOURCE='{secret.as_posix()}'\n",
                encoding="utf-8",
            )

        def compose(*args):
            subprocess.run(
                [
                    "docker",
                    "compose",
                    "--env-file",
                    str(envfile),
                    "-p",
                    project,
                    "-f",
                    str(ROOT / "compose.yaml"),
                    "--profile",
                    "demo",
                    *args,
                ],
                env={
                    k: v
                    for k, v in os.environ.items()
                    if not k.startswith(("RUNNER_", "COMPOSE_"))
                },
                cwd=ROOT,
                check=True,
            )

        configure(2, pw)
        try:
            compose("up", "-d", "--build", "--wait", "--wait-timeout", "150")
            ca = tmp / "ca.crt"
            compose("cp", "runner:/tmp/runner-ca.crt", str(ca))
            client = Client(port, ca)
            first = exercise(client, pw, target)
            new_password = secrets.token_urlsafe(22)
            configure(3, new_password)
            compose(
                "up",
                "-d",
                "--force-recreate",
                "--wait",
                "--wait-timeout",
                "80",
                "runner",
            )
            client.request("/auth/login", "POST", {"password": pw}, expected=401)
            current = client.request("/runs", token=client.login(new_password))
            assert (
                current["instanceId"] != first
                and current["runs"] == []
                and current["slots"] == 3
            )
            print(
                "PASS Compose: HTTPS, k6 1.8.0, concurrency, isolation, output, stop, external configuration and persistent CA"
            )
        finally:
            compose("down", "--volumes", "--remove-orphans", "--rmi", "local")


if __name__ == "__main__":
    main()
