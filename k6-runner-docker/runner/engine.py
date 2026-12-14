import asyncio
import base64
import collections
import hashlib
import json
import os
import re
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import time
import uuid
from pathlib import Path

import httpx
from fastapi import HTTPException

from .child import windows_job
from .http_log import http_output
from .results import Dashboard, read_results

ROOT = Path(__file__).parent
TERMINAL = {"finished", "failed", "stopped", "killed"}
HTTP_BUCKETS = ("2xx", "4xx", "5xx", "other")
LIVE_FIELDS = {
    "vus": ("value", "vus"),
    "load_reqs": ("rate", "rps"),
    "load_failed": ("rate", "failed"),
    "load_duration": ("p(95)", "p95"),
}


def version(binary):
    try:
        p = subprocess.run(
            [binary, "version"], capture_output=True, timeout=6, check=True
        )
        m = re.search(rb"\bk6 v(\d+\.\d+\.\d+[^\s(]*)", p.stdout)
        return m[1].decode() if m else "unknown"
    except (OSError, subprocess.SubprocessError):
        return None


class Run:
    def __init__(self, spec, owner, spec_json):
        self.owner = owner
        # Only the owner's explicit copy request may retrieve the full settings.
        self.spec_json = spec_json
        self.id = str(uuid.uuid4())
        self.name = spec.name
        self.load = spec.load.copy()
        self.runtime = spec.runtime
        # Retain a configuration view that can also be shown after reconnect.
        # Arbitrary URLs, values and bodies may contain credentials.
        self.public_config = {
            "scenarioKey": spec.scenarioKey,
            "load": {
                k: (list(v) if k in ("env", "tags") else v)
                for k, v in spec.load.items()
            },
            "variables": list(spec.variables),
            "commonHeaders": [h.key for h in spec.headers if h.enabled],
            "requests": [
                {
                    "name": s.name,
                    "method": s.method,
                    "enabled": s.enabled,
                    "timeout": s.timeout,
                    "redirects": s.redirects,
                    "bodyMode": s.body.mode,
                    "queryKeys": [r.key for r in s.query if r.enabled],
                    "headerNames": [r.key for r in s.headers if r.enabled],
                }
                for s in spec.requests
            ],
            "oauthSetup": spec.setupAuth.enabled,
            "logging": spec.logging,
            "runtime": spec.runtime.model_dump(),
            "checks": len(spec.checks),
            "thresholds": [
                {
                    "metric": t.metric,
                    "expression": t.expression,
                    "abortOnFail": t.abortOnFail,
                }
                for t in spec.thresholds
            ],
        }
        self.state = "starting"
        self.started = time.time()
        self.ended = None
        self.code = None
        self.reason = ""
        self.proc = None
        self.job = None
        self.stopping = False
        self.forced = False
        self.stop_task = None
        self.task = None
        self.api = 0
        self.dashboard = 0
        self.feed = Dashboard()
        self.summary = b""
        self.report = b""
        self.output = []
        self.continuations = set()
        self.bytes = 0
        self.incomplete = False
        self.mutex = threading.Lock()
        self.stats = {}
        self.total = {}
        self.http_counts = {key: 0 for key in HTTP_BUCKETS}
        self.history = collections.deque(maxlen=32)
        self.control_lock = asyncio.Lock()
        self.control_cache = {}
        self.revision = 0
        self.vus = self.load.get("vus", 0)
        self.maximum = self.load.get("maxVUs", self.vus)
        self.paused = False

    def read_pipe(self, pipe, stream):
        with pipe:
            if stream == "stderr" and self.public_config["logging"] == "full":
                records = http_output(pipe)
            else:
                records = iter(lambda: pipe.read(32768), b"")
            for data in records:
                with self.mutex:
                    if not self.incomplete:
                        try:
                            # Keep complete HTTP records together across both pipes,
                            # while bounding each chunk sent over the paired channel.
                            for start in range(0, len(data), 32768):
                                if start:
                                    self.continuations.add(len(self.output) + 1)
                                self.output.append((stream, data[start:start + 32768]))
                            self.bytes += len(data)
                        except MemoryError:
                            self.incomplete = True

    @property
    def used_bytes(self):
        return self.bytes + self.feed.size + len(self.summary) + len(self.report)

    def snapshot(self):
        return dict(
            id=self.id,
            name=self.name,
            logging=self.public_config["logging"],
            webDashboard=self.runtime.webDashboard,
            executor=self.load["executor"],
            state=self.state,
            start=self.started,
            end=self.ended,
            code=self.code,
            reason=self.reason,
            seq=len(self.output),
            incomplete=self.incomplete,
            bytes=self.bytes,
            hasSummary=bool(self.summary),
            hasReport=bool(self.report),
            dashboardGeneration=self.feed.generation,
            metrics=self.stats,
            total=self.total,
            httpCounts={**self.http_counts, "total": sum(self.http_counts.values())},
            history=list(self.history),
            vus=self.vus,
            maxVUs=self.maximum,
            initialMax=self.load.get("maxVUs", self.load.get("vus", 0)),
            revision=self.revision,
            paused=self.paused,
        )

    def chunks(self, after, limit):
        with self.mutex:
            rows = self.output[after : after + limit]
            continued = self.continuations.intersection(range(after + 1, after + len(rows) + 1))
        chunks = []
        for seq, (stream, data) in enumerate(rows, after + 1):
            item = dict(seq=seq, stream=stream, payload=base64.b64encode(data).decode())
            if seq in continued:
                item["continued"] = True
            chunks.append(item)
        return chunks


class Engine:
    def __init__(self, config):
        self.config = config
        self.runs = {}
        self.keys = {}
        self.ports = set()
        self.lock = asyncio.Lock()
        self.instance = str(uuid.uuid4())
        self.binary = shutil.which(config["k6"]) or config["k6"]
        self.http = None
        self.dashboard_assets = None

    async def open(self):
        self.http = httpx.AsyncClient(trust_env=False, timeout=3)

    async def close(self):
        for r in list(self.runs.values()):
            if r.state not in TERMINAL:
                self.stop(r)
        await asyncio.gather(
            *(r.task for r in self.runs.values() if r.task), return_exceptions=True
        )
        await self.http.aclose()

    def port(self):
        for _ in range(100):
            with socket.socket() as sock:
                sock.bind(("127.0.0.1", 0))
                n = sock.getsockname()[1]
            if n not in self.ports:
                self.ports.add(n)
                return n
        raise RuntimeError("Нет свободного loopback-порта")

    async def start(self, spec, key, owner):
        scoped_key = (owner, key)
        raw = spec.model_dump_json().encode()
        digest = hashlib.sha256(raw).digest()
        async with self.lock:
            if scoped_key in self.keys:
                rid, prior = self.keys[scoped_key]
                if digest != prior:
                    raise HTTPException(
                        409, "Этот ключ запуска уже использован для другой конфигурации"
                    )
                return self.runs[rid]
            if (
                sum(r.state not in TERMINAL for r in self.runs.values())
                >= self.config["slots"]
            ):
                raise HTTPException(409, "На runner заняты все слоты")
            if (
                sum(r.used_bytes for r in self.runs.values())
                >= self.config["logBudgetMiB"] * 1048576
            ):
                raise HTTPException(
                    409, "Очистите завершённые прогоны — достигнут бюджет памяти"
                )
            if await asyncio.to_thread(version, self.binary) != "1.8.0":
                raise HTTPException(
                    503, "Требуется k6 1.8.0. Проверьте путь в runner.json"
                )
            r = Run(spec, owner, raw)
            r.api = self.port()
            if r.runtime.webDashboard:
                r.dashboard = self.port()
            self.runs[r.id] = r
            self.keys[scoped_key] = (r.id, digest)
            source = (
                (ROOT / "driver.js")
                .read_bytes()
                .replace(
                    b"__RUN_DATA__",
                    base64.b64encode(
                        json.dumps(
                            {
                                **spec.model_dump(),
                                "allowedOrigins": self.config["targetOrigins"],
                            },
                            ensure_ascii=False,
                        ).encode()
                    ),
                )
            )
            r.task = asyncio.create_task(self._run(r, source))
            return r

    def remove(self, r):
        if r.state not in TERMINAL:
            raise HTTPException(409, "Прогон ещё работает")
        del self.runs[r.id]
        for k, (rid, _) in list(self.keys.items()):
            if rid == r.id:
                del self.keys[k]

    async def _run(self, r, source):
        env = {
            k: v for k, v in os.environ.items() if not k.startswith(("K6_", "RUNNER_"))
        }
        env.update(K6_NO_USAGE_REPORT="true", NO_COLOR="1")
        args = [
            self.binary,
            "run",
            "--config",
            str(ROOT / "k6-config.json"),
            "--no-color",
            "--address",
            f"127.0.0.1:{r.api}",
        ]
        if r.runtime.noConnectionReuse:
            args.append("--no-connection-reuse")
        if r.runtime.discardResponseBodies:
            args.append("--discard-response-bodies")
        if r.runtime.quiet:
            args.append("--quiet")
        if r.runtime.insecureSkipTLSVerify:
            args.append("--insecure-skip-tls-verify")
        if r.public_config["logging"] == "full":
            args.extend(["--http-debug=headers", "--log-format=json"])
        if sys.platform == "linux":
            args = [
                sys.executable,
                str(ROOT / "child.py"),
                str(os.getpid()),
                shutil.which(self.binary) or self.binary,
                *args[1:],
            ]
        readers = []
        watcher = None
        writer = None
        directory = None
        try:
            # Short runs can finish before the first dashboard sample.
            directory = tempfile.TemporaryDirectory(prefix="k6-summary-", ignore_cleanup_errors=True)
            folder = Path(directory.name)
            if r.runtime.webDashboard:
                env.update(
                    K6_WEB_DASHBOARD="true",
                    K6_WEB_DASHBOARD_HOST="127.0.0.1",
                    K6_WEB_DASHBOARD_PORT=str(r.dashboard),
                    K6_WEB_DASHBOARD_PERIOD="1s",
                    K6_WEB_DASHBOARD_EXPORT=str(folder / "report.html"),
                )
            statistics = ["avg", "min", "med", "max", "p(90)", "p(95)", "p(99)"]
            for threshold in r.public_config["thresholds"]:
                field = re.match(r"p\([0-9.]+\)", threshold["expression"])
                if field and field[0] not in statistics:
                    statistics.append(field[0])
            args.extend([
                "--summary-mode=full",
                "--summary-trend-stats=" + ",".join(statistics),
                "--summary-export", str(folder / "summary.json"), "-",
            ])
            r.proc = subprocess.Popen(
                args,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                bufsize=0,
                env=env,
            )
            r.job = windows_job(r.proc)
            for name in ("stdout", "stderr"):
                t = threading.Thread(
                    target=r.read_pipe, args=(getattr(r.proc, name), name), daemon=True
                )
                t.start()
                readers.append(t)

            def write_input(data):
                with r.proc.stdin as pipe:
                    view = memoryview(data)
                    while view:
                        view = view[pipe.write(view) :]

            writer = asyncio.create_task(asyncio.to_thread(write_input, source))
            monitor = self.monitor if r.runtime.webDashboard else self.monitor_metrics
            watcher = asyncio.create_task(monitor(r))
            while r.proc.poll() is None:
                await asyncio.sleep(0.075)
            r.code = r.proc.returncode
            await asyncio.gather(writer, return_exceptions=True)
            await asyncio.gather(*(asyncio.to_thread(t.join) for t in readers))
            watcher.cancel()
            await asyncio.gather(watcher, return_exceptions=True)
            watcher = None
            r.summary, r.report, metrics = await asyncio.to_thread(
                read_results, folder, r.output, bool(r.public_config["thresholds"])
            )
            self.final_metrics(r, metrics)
            if r.stopping:
                r.state = "killed" if r.forced else "stopped"
            elif r.code == 0:
                r.state = "finished"
            else:
                r.state = "failed"
                r.reason = (
                    "Нарушен threshold" if r.code == 99 else "Ошибка k6, см. консоль"
                )
                if r.code != 99 and any(
                    b"OAuth setup:" in chunk for _, chunk in r.output
                ):
                    r.reason = "Ошибка OAuth в setup"
        except Exception as exc:
            if r.proc and r.proc.poll() is None:
                r.proc.kill()
                await asyncio.to_thread(r.proc.wait)
            r.state = "failed"
            r.reason = str(exc)
        finally:
            if watcher:
                watcher.cancel()
                await asyncio.gather(watcher, return_exceptions=True)
            if r.job:
                r.job()
            r.feed.clear()
            r.ended = time.time()
            self.ports.difference_update([r.api, r.dashboard])
            if directory:
                directory.cleanup()

    @staticmethod
    def final_metrics(r, metrics):
        for key in HTTP_BUCKETS:
            metric = metrics.get("load_http_" + key)
            if metric:
                r.http_counts[key] = int(metric["count"])
        for name, aggregate, label in [
            ("load_reqs", "rate", "rps"),
            ("load_failed", "value", "failed"),
            ("load_duration", "p(95)", "p95"),
            ("vus", "value", "vus"),
        ]:
            value = metrics.get(name, {}).get(aggregate)
            if value is not None:
                r.total[label] = value

    async def monitor_metrics(self, r):
        # Without the web dashboard, the k6 control API provides cumulative samples.
        endpoint = f"http://127.0.0.1:{r.api}/v1"
        while r.proc.poll() is None:
            try:
                if r.state == "starting":
                    status = await self.http.get(endpoint + "/status")
                    status.raise_for_status()
                    if status.json()["data"]["attributes"]["running"] and r.state == "starting":
                        r.state = "running"
                response = await self.http.get(endpoint + "/metrics")
                response.raise_for_status()
                samples = {
                    item["id"]: item["attributes"]["sample"] or {}
                    for item in response.json()["data"]
                }
                for key in HTTP_BUCKETS:
                    count = samples.get("load_http_" + key, {}).get("count")
                    if count is not None:
                        r.http_counts[key] = max(r.http_counts[key], int(count))
                snapshot = {}
                for metric, (field, label) in LIVE_FIELDS.items():
                    value = samples.get(metric, {}).get(field)
                    if value is not None:
                        snapshot[label] = value
                if snapshot:
                    r.stats = snapshot
                    r.total = snapshot.copy()
                    r.history.append(snapshot)
            except (httpx.HTTPError, ValueError, KeyError, TypeError):
                if r.stopping:
                    return
            await asyncio.sleep(0.2 if r.state == "starting" else 1)

    async def monitor(self, r):
        while r.proc.poll() is None:
            try:
                async with self.http.stream(
                    "GET",
                    f"http://127.0.0.1:{r.dashboard}/events",
                    timeout=httpx.Timeout(2, read=None),
                ) as resp:
                    resp.raise_for_status()
                    if r.feed.events:
                        r.feed.clear()
                    types = {}
                    aggregates = {}
                    event = ""
                    data = []
                    async for line in resp.aiter_lines():
                        if line.startswith("event:"):
                            event = line[6:].strip()
                        elif line.startswith("data:"):
                            data.append(line[5:].strip())
                        elif not line and data:
                            payload = "\n".join(data).lstrip()
                            obj = json.loads(payload)
                            r.feed.append(event, payload)
                            data = []
                            if event == "stop":
                                return
                            if event == "start" and r.state == "starting":
                                r.state = "running"
                            if event == "param":
                                aggregates = obj["aggregates"]
                            if event == "metric":
                                types.update(obj)
                            if event in ("snapshot", "cumulative"):
                                snapshot = {}
                                for name, values in zip(sorted(types), obj):
                                    vals = dict(
                                        zip(
                                            aggregates.get(types[name]["type"], []),
                                            values or [],
                                        )
                                    )
                                    if event == "cumulative" and name.startswith("load_http_"):
                                        key = name.removeprefix("load_http_")
                                        if key in r.http_counts and "count" in vals:
                                            r.http_counts[key] = max(r.http_counts[key], int(vals["count"]))
                                    if name in LIVE_FIELDS:
                                        agg, label = LIVE_FIELDS[name]
                                        if agg in vals:
                                            snapshot[label] = vals[agg]
                                if event == "snapshot":
                                    if "vus" not in snapshot and "vus" in r.total:
                                        snapshot["vus"] = r.total["vus"]
                                    r.stats = snapshot
                                    r.history.append(snapshot)
                                else:
                                    r.total = snapshot
            except (httpx.HTTPError, ValueError, KeyError, TypeError):
                if not r.stopping:
                    await asyncio.sleep(0.2)
                else:
                    return

    async def patch(self, r, attributes, timeout=5):
        if not r.proc or r.proc.poll() is not None:
            raise HTTPException(409, "Процесс ещё не готов или уже вышел")
        try:
            resp = await self.http.patch(
                f"http://127.0.0.1:{r.api}/v1/status",
                json={
                    "data": {
                        "type": "status",
                        "id": "default",
                        "attributes": attributes,
                    }
                },
                timeout=timeout,
            )
            if not resp.is_success:
                raise HTTPException(409, "k6 отклонил команду: " + resp.text[:550])
            return resp.json()["data"]["attributes"]
        except (httpx.HTTPError, ValueError, KeyError) as e:
            raise HTTPException(503, "Канал управления k6 временно недоступен") from e

    def stop(self, r):
        if r.state in TERMINAL or r.stopping or (r.proc and r.proc.poll() is not None):
            return
        r.stopping = True
        r.state = "stopping"
        r.stop_task = asyncio.create_task(self._stop(r))

    async def _stop(self, r):
        deadline = time.monotonic() + self.config["stopTimeout"]
        sent = False
        while r.state not in TERMINAL and time.monotonic() < deadline:
            if not sent:
                try:
                    await self.patch(r, {"stopped": True}, timeout=1)
                    sent = True
                except HTTPException:
                    pass
            await asyncio.sleep(0.1)
        if r.proc and r.proc.poll() is None:
            r.forced = True
            r.proc.kill()

    async def control(self, r, body, key):
        async with r.control_lock:
            if key in r.control_cache:
                if body != r.control_cache[key]:
                    raise HTTPException(409, "Конфликт ключа команды")
                return r.snapshot()
            if (
                r.load["executor"] != "externally-controlled"
                or r.state not in ("running", "paused")
                or r.stopping
            ):
                raise HTTPException(409, "Управление недоступно")
            if type(body.get("revision")) is not int or body["revision"] != r.revision:
                raise HTTPException(409, "Состояние изменилось. Обновите команду")
            args = {k: v for k, v in body.items() if k != "revision"}
            if set(args) == {"paused"} and type(args["paused"]) == bool:
                await self.patch(r, args, timeout=self.config["stopTimeout"] + 5)
                r.paused = args["paused"]
                if not r.stopping and r.state not in TERMINAL:
                    r.state = "paused" if r.paused else "running"
            elif set(args) == {"vus", "maxVUs"} and all(
                type(i) == int for i in args.values()
            ):
                v, m = args["vus"], args["maxVUs"]
                if (
                    not 0 <= v <= m <= self.config["maxVUs"]
                    or m < r.snapshot()["initialMax"]
                ):
                    raise HTTPException(422, "Недопустимые VU или maxVUs")
                await self.patch(r, {"vus": v, "vus-max": m}, timeout=30)
                r.vus = v
                r.maximum = m
            else:
                raise HTTPException(422, "Ожидались vus/maxVUs или paused")
            r.revision += 1
            r.control_cache[key] = dict(body)
            return r.snapshot()
