import asyncio
import collections
import hashlib
import json
import re
import secrets
import time
from contextlib import asynccontextmanager
from dataclasses import dataclass

from cryptography import x509
import uvicorn
from fastapi import FastAPI, HTTPException, Request, Response
from fastapi.responses import JSONResponse, StreamingResponse
from pydantic import ValidationError

from .engine import TERMINAL, Engine, version
from .results import artifact_page, native_dashboard
from .model import EXECUTORS, RunSpec
from .security import credentials, verify_password
from .pair_api import install_pairing
from .pair_wire import PREFIX as PAIR_PREFIX, public_pin

PREFIX = "/api/v1"
LIMIT = 5 * 1024 * 1024


@dataclass(frozen=True)
class Session:
    owner: bytes
    expires: float
    password_hash: str


async def object_body(request, limit=LIMIT):
    if (
        request.headers.get("content-type", "").split(";")[0].strip()
        != "application/json"
    ):
        raise HTTPException(415, "Требуется application/json")
    data = bytearray()
    async for chunk in request.stream():
        if len(data) + len(chunk) > limit:
            raise HTTPException(413, "Слишком большой запрос")
        data.extend(chunk)
    try:
        value = json.loads(data)
        if isinstance(value, dict):
            return value
    except (ValueError, RecursionError):
        pass
    raise HTTPException(422, "Требуется объект JSON")


def command_key(req):
    key = req.headers.get("idempotency-key", "")
    if len(key) < 8 or len(key) > 128:
        raise HTTPException(422, "Требуется Idempotency-Key")
    return key


def create_app(folder, cfg, identity):
    engine = Engine(cfg)
    sessions = {}
    clients = set()  # Only hashes of independently generated recovery secrets.
    attempts = collections.defaultdict(collections.deque)
    hashing = asyncio.Semaphore(2)

    @asynccontextmanager
    async def lifespan(app):
        await engine.open()
        app.state.version = await asyncio.to_thread(version, engine.binary)
        try:
            yield
        finally:
            await engine.close()

    app = FastAPI(lifespan=lifespan, docs_url=None, redoc_url=None, openapi_url=None)

    app.state.shutting_down = lambda: False

    def password_hash():
        return credentials(folder)["phc"]

    def authorized(key):
        ticket = sessions.get(key)
        if (
            ticket
            and ticket.expires > time.time()
            and ticket.password_hash == password_hash()
        ):
            return ticket
        sessions.pop(key, None)
        return None

    @app.middleware("http")
    async def gate(req, call_next):
        origin = req.headers.get("origin", "")
        cors = {
            "Vary": "Origin",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
        }
        if origin:
            if origin not in cfg["origins"]:
                return JSONResponse({"detail": "Origin запрещён"}, 403, headers=cors)
            cors.update(
                {
                    "Access-Control-Allow-Origin": origin,
                    "Access-Control-Allow-Headers": "Authorization, Content-Type, Idempotency-Key, Last-Event-ID",
                    "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
                    "Access-Control-Allow-Private-Network": "true",
                    "Access-Control-Expose-Headers": "Retry-After",
                }
            )
        if req.method == "OPTIONS" and origin:
            return Response(status_code=204, headers=cors)
        if req.method != "POST" or req.url.path not in {
            PREFIX + "/auth/login",
            PAIR_PREFIX + "start",
            PAIR_PREFIX + "finish",
            PAIR_PREFIX + "exchange",
        }:
            auth = req.headers.get("authorization", "")
            key = (
                hashlib.sha256(auth[7:].encode()).digest()
                if auth.startswith("Bearer ")
                else None
            )
            session = authorized(key)
            if session is None:
                return JSONResponse(
                    {"detail": "Требуется вход на runner"}, 401, headers=cors
                )
            req.state.key = key
            req.state.owner = session.owner
        resp = await call_next(req)
        resp.headers.update(cors)
        return resp

    def charge(req):
        now = time.monotonic()
        for addr, queue in list(attempts.items()):
            while queue and queue[0] <= now - 60:
                queue.popleft()
            if not queue:
                del attempts[addr]
        addr = req.client.host
        if len(attempts[addr]) >= 6 or sum(map(len, attempts.values())) >= 60:
            raise HTTPException(
                429,
                "Слишком много попыток. Повторите через минуту",
                headers={"Retry-After": "60"},
            )
        attempts[addr].append(now)
        return addr, now

    def success(attempt):
        addr, when = attempt
        queue = attempts.get(addr)
        if queue and when in queue:
            queue.remove(when)

    install_pairing(
        app, cfg, identity, lambda: credentials(folder), object_body, charge, success
    )

    @app.post(PREFIX + "/auth/login")
    async def login(req: Request):
        obj = await object_body(req, 8192)
        phc = password_hash()
        paired = req.scope.get("k6.pair.phc")
        if paired is not None:
            if paired != phc or set(obj) - {"clientKey"}:
                raise HTTPException(401, "Повторите вход")
        else:
            pw = obj.get("password")
            if (
                not isinstance(pw, str)
                or not pw
                or set(obj) - {"password", "clientKey"}
            ):
                raise HTTPException(422, "Требуется пароль runner")
            attempt = charge(req)
            async with hashing:
                if not await asyncio.to_thread(verify_password, phc, pw):
                    raise HTTPException(401, "Неверный пароль")
            success(attempt)
            if phc != password_hash():
                raise HTTPException(401, "Пароль изменён")
        if "clientKey" in obj:
            client_key = obj["clientKey"]
            if not isinstance(client_key, str) or not re.fullmatch(
                r"[A-Za-z0-9_-]{43}", client_key
            ):
                raise HTTPException(422, "Неверный формат кода восстановления клиента")
            owner = hashlib.sha256(client_key.encode("ascii")).digest()
            if owner not in clients:
                raise HTTPException(
                    410, "Код клиента не действует на этом экземпляре runner"
                )
        else:
            client_key = secrets.token_urlsafe(32)
            owner = hashlib.sha256(client_key.encode("ascii")).digest()
            clients.add(owner)
        for key in list(sessions):
            authorized(key)
        app.state.version = await asyncio.to_thread(version, engine.binary)
        token = secrets.token_urlsafe(32)
        expiry = time.time() + 3600 * cfg["sessionHours"]
        sessions[hashlib.sha256(token.encode()).digest()] = Session(owner, expiry, phc)
        return {"accessToken": token, "expiresAt": expiry, "clientKey": client_key}

    @app.post(PREFIX + "/auth/logout", status_code=204)
    async def logout(req: Request):
        sessions.pop(req.state.key, None)
        return Response(status_code=204)

    def snapshot(owner):
        runs = [r for r in engine.runs.values() if r.owner == owner]
        return dict(
            instanceId=engine.instance,
            k6Version=app.state.version,
            ready=app.state.version == "1.8.0",
            slots=cfg["slots"],
            active=sum(r.state not in TERMINAL for r in runs),
            maxVUs=cfg["maxVUs"],
            logBudgetMiB=cfg["logBudgetMiB"],
            usedBytes=sum(r.used_bytes for r in runs),
            runs=[r.snapshot() for r in runs],
        )

    @app.get(PREFIX + "/runs")
    async def runs(req: Request):
        return snapshot(req.state.owner)

    @app.get(PREFIX + "/health")
    async def health(req: Request):
        return {k: v for k, v in snapshot(req.state.owner).items() if k != "runs"}

    @app.get(PREFIX + "/capabilities")
    async def caps():
        return {
            "schemaVersion": 1,
            "executors": EXECUTORS,
            "maxVUs": cfg["maxVUs"],
            "targetOrigins": cfg["targetOrigins"],
        }

    def find(req, rid):
        run = engine.runs.get(rid)
        if run is None or run.owner != req.state.owner:
            raise HTTPException(404, "Прогон отсутствует")
        return run

    @app.post(PREFIX + "/runs", status_code=202)
    async def start(req: Request):
        body = await object_body(req)
        try:
            spec = RunSpec.model_validate(body)
            spec.validate_for(cfg["maxVUs"], cfg["targetOrigins"])
        except ValidationError as e:
            err = e.errors(include_input=False, include_url=False)[0]
            raise HTTPException(
                422, ".".join(map(str, err["loc"])) + " — " + err["msg"]
            )
        except (ValueError, TypeError, OverflowError) as e:
            raise HTTPException(422, str(e))
        run = await engine.start(spec, command_key(req), req.state.owner)
        return {"runId": run.id, **run.snapshot()}

    @app.get(PREFIX + "/runs/{rid}/config")
    async def config(rid: str, req: Request):
        return find(req, rid).public_config

    @app.get(PREFIX + "/runs/{rid}/copy")
    async def copy_run(rid: str, req: Request):
        return Response(find(req, rid).spec_json, media_type="application/json")

    @app.get(PREFIX + "/runs/{rid}/summary")
    async def run_summary(rid: str, req: Request, afterSeq: int = 0):
        return artifact_page(find(req, rid).summary, afterSeq)

    @app.get(PREFIX + "/runs/{rid}/report")
    async def run_report(rid: str, req: Request, afterSeq: int = 0):
        return artifact_page(find(req, rid).report, afterSeq)

    @app.get(PREFIX + "/runs/{rid}/dashboard")
    async def dashboard(rid: str, req: Request, afterSeq: int = 0):
        run = find(req, rid)
        if not run.runtime.webDashboard:
            raise HTTPException(404, "Web Dashboard выключен для этого прогона")
        page = run.feed.page(afterSeq)
        if afterSeq == 0 and page["events"]:
            if engine.dashboard_assets is None:
                engine.dashboard_assets = await native_dashboard(engine.http, run.dashboard)
            page["assets"] = engine.dashboard_assets
        return page

    @app.get(PREFIX + "/runs/{rid}/output")
    async def output(rid: str, req: Request, afterSeq: int = 0, limit: int = 32):
        r = find(req, rid)
        if afterSeq < 0 or not 1 <= limit <= 128:
            raise HTTPException(422, "Недопустимый курсор или limit")
        rows = r.chunks(afterSeq, limit)
        return {
            "chunks": rows,
            "next": rows[-1]["seq"] if rows else afterSeq,
            "last": len(r.output),
        }

    @app.post(PREFIX + "/runs/{rid}/stop", status_code=202)
    async def stop(rid: str, req: Request):
        r = find(req, rid)
        engine.stop(r)
        return r.snapshot()

    @app.patch(PREFIX + "/runs/{rid}/control")
    async def control(rid: str, req: Request):
        return await engine.control(
            find(req, rid), await object_body(req, 1024), command_key(req)
        )

    @app.delete(PREFIX + "/runs/{rid}", status_code=204)
    async def delete(rid: str, req: Request):
        engine.remove(find(req, rid))
        return Response(status_code=204)

    @app.get(PREFIX + "/events")
    async def events(req: Request):
        async def frames():
            previous = None
            last = 0
            while (
                not app.state.shutting_down()
                and authorized(req.state.key)
                and not await req.is_disconnected()
            ):
                payload = json.dumps(
                    snapshot(req.state.owner), ensure_ascii=False, separators=(",", ":")
                )
                if payload != previous:
                    yield "event: sync\ndata: " + payload + "\n\n"
                    previous = payload
                    last = time.monotonic()
                elif time.monotonic() - last > 8:
                    yield ": heartbeat\n\n"
                    last = time.monotonic()
                await asyncio.sleep(0.35)

        return StreamingResponse(
            frames(),
            media_type="text/event-stream",
            headers={"X-Accel-Buffering": "no"},
        )

    return app


def serve_https(auth_folder, cfg, certificate, key):
    identity = public_pin(x509.load_pem_x509_certificate(certificate.read_bytes()))
    app = create_app(auth_folder, cfg, identity)
    config = uvicorn.Config(
        app,
        host=cfg["host"],
        port=cfg["port"],
        ssl_certfile=str(certificate),
        ssl_keyfile=str(key),
        access_log=False,
        proxy_headers=False,
        timeout_graceful_shutdown=3,
    )
    server = uvicorn.Server(config)
    # Allow live event streams to end before Uvicorn waits for ASGI shutdown.
    app.state.shutting_down = lambda: server.should_exit
    server.run()
