"""Declarative public input. No shell, script names, k6 CLI flags or code fields."""

import base64
import json
import re
from typing import Literal
from urllib.parse import urlsplit

from pydantic import BaseModel, ConfigDict, Field, StrictBool, model_validator

from .security import origin


class Input(BaseModel):
    model_config = ConfigDict(extra="forbid", allow_inf_nan=False)


class Pair(Input):
    key: str
    value: str = ""
    enabled: bool = True


class Part(Pair):
    filename: str = ""
    mime: str = "application/octet-stream"


class Body(Input):
    mode: Literal["none", "json", "raw", "form", "multipart"] = "none"
    text: str = ""
    rows: list[Part] = Field(default_factory=list)

    @model_validator(mode="after")
    def valid(self):
        if self.mode == "json":
            try:
                json.loads(self.text)
            except ValueError:
                raise ValueError(
                    "JSON-тело должно быть корректным JSON. Переменные указываются внутри строк."
                )
        if self.mode == "multipart":
            for row in self.rows:
                if row.enabled and row.filename:
                    base64.b64decode(row.value, validate=True)
        return self


class StepAuth(Input):
    mode: Literal["none", "basic", "client-id", "oauth", "bearer", "off"] = "none"
    token: str = ""
    inputSHA256: str = Field(default="", pattern=r"^(?:[a-f0-9]{64})?$")
    user: str = ""
    password: str = ""


class Step(Input):
    auth: StepAuth = Field(default_factory=StepAuth)
    name: str = "Запрос"
    method: str = Field(default="GET", pattern=r"^[A-Z][A-Z0-9-]{0,20}$")
    url: str = ""
    path: str = ""
    enabled: bool = True
    headers: list[Pair] = Field(default_factory=list)
    query: list[Pair] = Field(default_factory=list)
    body: Body = Field(default_factory=Body)
    timeout: str = "30s"
    redirects: int = Field(default=0, ge=0, le=20)
    tags: dict[str, str] = Field(default_factory=dict)
    correlation: bool = False


class Setup(Input):
    enabled: bool = False
    request: Step = Field(default_factory=lambda: Step(name="OAuth", method="POST"))
    tokenPath: str = "$.access_token"
    tokenTypePath: str = ""
    expiresInPath: str = ""
    user: str = ""
    password: str = ""
    basic: bool = False
    timeout: str = "60s"
    status: int = Field(default=0, ge=0, le=599)


class Assertion(Input):
    step: str = ""
    field: Literal["status", "json"] = "status"
    path: str = ""
    op: Literal["==", "!=", ">", "<", ">=", "<="] = "=="
    value: str = "200"


class Threshold(Input):
    metric: Literal[
        "load_duration",
        "load_reqs",
        "load_failed",
        "checks",
        "iteration_duration",
        "dropped_iterations",
    ]
    expression: str = Field(
        pattern=r"^(avg|min|max|med|rate|count|p\((?:100|\d{1,2})(?:\.\d+)?\))\s*(?:<=|>=|==|!=|<|>)\s*\d+(?:\.\d+)?$"
    )
    abortOnFail: bool = False
    tags: dict[str, str] = Field(default_factory=dict)


EXECUTORS = {
    "shared-iterations": ["vus", "iterations", "maxDuration"],
    "per-vu-iterations": ["vus", "iterations", "maxDuration"],
    "constant-vus": ["vus", "duration"],
    "ramping-vus": ["startVUs", "stages", "gracefulRampDown"],
    "constant-arrival-rate": [
        "rate",
        "timeUnit",
        "duration",
        "preAllocatedVUs",
        "maxVUs",
    ],
    "ramping-arrival-rate": [
        "startRate",
        "timeUnit",
        "stages",
        "preAllocatedVUs",
        "maxVUs",
    ],
    "externally-controlled": ["vus", "maxVUs", "duration"],
}
DURATION = re.compile(r"(?:\d+(?:\.\d+)?(?:ns|us|µs|ms|s|m|h))+")
UNITS = {"h": 3600, "m": 60, "s": 1, "ms": 0.001, "us": 1e-6, "µs": 1e-6, "ns": 1e-9}


def seconds(value):
    if not isinstance(value, str) or not DURATION.fullmatch(value):
        raise ValueError(
            "Длительность должна содержать единицу времени, например 30s или 1m30s"
        )
    return sum(
        float(n) * UNITS[u]
        for n, u in re.findall(r"(\d+(?:\.\d+)?)(ns|us|µs|ms|s|m|h)", value)
    )


def validate_load(load, max_vus):
    ex = load.get("executor")
    if ex not in EXECUTORS:
        raise ValueError("Неизвестный executor")
    common = {"executor", "startTime", "tags", "env", "exec", "options"}
    if ex != "externally-controlled":
        common.add("gracefulStop")
    unknown = set(load) - common - set(EXECUTORS[ex])
    if unknown:
        raise ValueError("Недопустимые поля нагрузки: " + ", ".join(sorted(unknown)))
    if load.get("exec", "default") != "default":
        raise ValueError("Допустимо встроенное действие default")
    if load.get("options", {}) != {}:
        raise ValueError("HTTP-исполнитель поддерживает пустой объект options")
    for key in ["tags", "env"]:
        if not isinstance(load.get(key, {}), dict) or not all(
            isinstance(v, str) for v in load.get(key, {}).values()
        ):
            raise ValueError(key + " должен быть объектом строк")
    for key in [
        "duration",
        "startTime",
        "gracefulStop",
        "gracefulRampDown",
        "maxDuration",
        "timeUnit",
    ]:
        if key in load:
            seconds(load[key])
    for key in [
        "vus",
        "maxVUs",
        "preAllocatedVUs",
        "startVUs",
        "iterations",
        "rate",
        "startRate",
    ]:
        if key in load and (type(load[key]) != int or load[key] < 0):
            raise ValueError("Некорректное поле " + key)
    for key in ["vus", "maxVUs", "startVUs", "preAllocatedVUs"]:
        if load.get(key, 0) > max_vus:
            raise ValueError("Превышен лимит VU runner")
    if ex.startswith("ramping"):
        stages = load.get("stages")
        if not isinstance(stages, list) or not stages:
            raise ValueError("Добавьте этапы нагрузки")
        for stage in stages:
            if (
                not isinstance(stage, dict)
                or set(stage) != {"duration", "target"}
                or type(stage["target"]) != int
                or stage["target"] < 0
            ):
                raise ValueError("У этапа требуются duration и целое target ≥ 0")
            seconds(stage["duration"])
            if ex == "ramping-vus" and stage["target"] > max_vus:
                raise ValueError("Этап выше лимита VU")
    if ex in ("constant-vus", "constant-arrival-rate", "externally-controlled"):
        d = seconds(load.get("duration"))
        if ex != "externally-controlled" and d < 1:
            raise ValueError("duration должна быть ≥ 1s")
    if (
        ex in ("constant-vus", "per-vu-iterations", "shared-iterations")
        and load.get("vus", 1) < 1
    ):
        raise ValueError("vus ≥ 1")
    if "iterations" in ex and (
        load.get("iterations", 1) < 1 or seconds(load.get("maxDuration", "10m")) < 1
    ):
        raise ValueError("iterations и maxDuration должны быть положительными")
    if ex == "shared-iterations" and load.get("iterations", 1) < load.get("vus", 1):
        raise ValueError("iterations ≥ vus")
    if ex == "constant-arrival-rate" and load.get("rate", 0) <= 0:
        raise ValueError("rate > 0")
    if "arrival-rate" in ex and (
        "preAllocatedVUs" not in load or seconds(load.get("timeUnit", "1s")) <= 0
    ):
        raise ValueError("Проверьте preAllocatedVUs и timeUnit")
    floor = (
        load.get("vus", 0)
        if ex == "externally-controlled"
        else load.get("preAllocatedVUs", 0)
    )
    if load.get("maxVUs", floor) < floor:
        raise ValueError("maxVUs меньше числа VU")
    if ex == "ramping-vus" and not any(
        [load.get("startVUs", 1), *(s["target"] for s in load["stages"])]
    ):
        raise ValueError("Нужен хотя бы один VU")


class RuntimeOptions(Input):
    webDashboard: StrictBool = True
    noConnectionReuse: StrictBool = False
    discardResponseBodies: StrictBool = False
    quiet: StrictBool = False
    insecureSkipTLSVerify: StrictBool = False


class RunSpec(Input):
    schemaVersion: Literal[1] = 1
    name: str = Field(min_length=1, max_length=128)
    scenarioKey: str = Field(default="main", pattern=r"^[a-zA-Z0-9_-]+$")
    load: dict
    baseURL: str = ""
    variables: dict[str, str] = Field(default_factory=dict)
    headers: list[Pair] = Field(default_factory=list)
    requests: list[Step] = Field(min_length=1, max_length=100)
    setupAuth: Setup = Field(default_factory=Setup)
    checks: list[Assertion] = Field(default_factory=list)
    thresholds: list[Threshold] = Field(default_factory=list)
    logging: Literal["off", "failed", "all", "full"] = "failed"
    runtime: RuntimeOptions = Field(default_factory=RuntimeOptions)

    def validate_for(self, max_vus, targets):
        validate_load(self.load, max_vus)
        enabled = [s for s in self.requests if s.enabled]
        if not enabled:
            raise ValueError("Включите хотя бы один HTTP-шаг")
        if len(set(s.name for s in enabled)) != len(enabled):
            raise ValueError("Названия включённых шагов должны различаться")
        if self.setupAuth.enabled:
            seconds(self.setupAuth.timeout)
            if not re.fullmatch(r"\$(?:\.[\w-]+|\[\d+\])*", self.setupAuth.tokenPath):
                raise ValueError("Некорректный путь к токену")
        variables = {**self.load.get("env", {}), **self.variables}
        load_origins = set()
        automatic = []
        for step in enabled + (
            [self.setupAuth.request] if self.setupAuth.enabled else []
        ):
            url = step.url or (self.baseURL.rstrip("/") + "/" + step.path.lstrip("/"))
            url = re.sub(r"\{\{([\w.-]+)\}\}", lambda m: variables.get(m[1], ""), url)
            parts = urlsplit(url)
            if (
                parts.scheme not in ("https", "http")
                or not parts.hostname
                or parts.username
                or parts.password
            ):
                raise ValueError(
                    "Требуется HTTP(S) URL без встроенного пароля: " + step.name
                )
            destination = origin(f"{parts.scheme}://{parts.netloc}")
            if destination not in targets:
                raise ValueError(
                    "Origin запроса не разрешён на этом runner: " + step.name
                )
            if seconds(step.timeout) <= 0:
                raise ValueError("timeout > 0")
            setup = step is self.setupAuth.request
            headers = {}
            for rows in ([step.headers] if setup else [self.headers, step.headers]):
                seen = set()
                for h in rows:
                    if not h.enabled:
                        continue
                    if (not re.fullmatch(r"[A-Za-z0-9!#$%&'*+.^_`|~-]+", h.key)
                            or "\n" in h.value or "\r" in h.value):
                        raise ValueError("Некорректный заголовок")
                    key = h.key.lower()
                    if key in ("authorization", "host") and key in seen:
                        label = "Host" if key == "host" else "Authorization"
                        raise ValueError(f"Повторяется {label} в одной таблице: " + step.name)
                    seen.add(key)
                    headers[key] = h.value
            if "host" in headers:
                host = re.sub(
                    r"\{\{([\w.-]+)\}\}",
                    lambda m: variables.get(m[1], m[0]),
                    headers["host"],
                )
                try:
                    if re.search(r"[\s/?#@,\\]", host) or host.endswith(":"):
                        raise ValueError
                    origin("http://" + host)
                except ValueError:
                    raise ValueError(
                        "Укажите Host без протокола и пути, например api.example.org:8443. Шаг — "
                        + step.name
                    ) from None
            for row in step.query:
                if row.enabled and not row.key:
                    raise ValueError("Пустое имя query-параметра")
            template_values = [step.url or self.baseURL + "/" + step.path]
            template_values.extend(x.value for x in step.query if x.enabled)
            if setup:
                if self.setupAuth.basic and "authorization" not in headers:
                    template_values.extend([self.setupAuth.user, self.setupAuth.password])
            else:
                load_origins.add(destination)
                mode = step.auth.mode
                if mode in ("oauth", "bearer", "off"):
                    headers.pop("authorization", None)
                if mode == "oauth" and not self.setupAuth.enabled:
                    raise ValueError("Включите OAuth в setup для шага: " + step.name)
                if mode == "bearer":
                    if not step.auth.token.strip() or re.search(r"[\r\n]", step.auth.token):
                        raise ValueError("Проверьте Bearer-токен шага: " + step.name)
                    template_values.append(step.auth.token)
                if mode == "none" and "authorization" not in headers and self.setupAuth.enabled:
                    automatic.append(step.name)
                if mode == "client-id" or (mode == "basic" and "authorization" not in headers):
                    template_values.extend([step.auth.user, step.auth.password])
            if "authorization" in headers and not headers["authorization"].strip():
                raise ValueError("Пустой Authorization. Заполните или отключите строку: " + step.name)
            template_values.extend(headers.values())
            if step.body.mode in ("form", "multipart"):
                template_values.extend(
                    x.value for x in step.body.rows if x.enabled and not x.filename
                )
            elif step.body.mode in ("raw", "json"):
                template_values.append(step.body.text)
            keys = set(re.findall(r"\{\{([\w.-]+)\}\}", "\n".join(template_values)))
            available = set(variables)
            if step is not self.setupAuth.request and self.setupAuth.enabled:
                available.update(
                    ["setup.access_token", "setup.token_type", "setup.expires_in"]
                )
            if keys - available:
                raise ValueError(
                    "Неизвестные переменные: " + ", ".join(sorted(keys - available))
                )
        # Do not silently share a setup credential across different APIs.
        if len(load_origins) > 1 and automatic:
            raise ValueError(
                "Для разных API явно выберите OAuth или режим без Authorization: "
                + ", ".join(automatic)
            )
        for t in self.thresholds:
            allowed = {
                "load_failed": {"rate"},
                "checks": {"rate"},
                "load_reqs": {"count", "rate"},
                "dropped_iterations": {"count", "rate"},
            }
            stat = re.split(r"[<>=!]", t.expression)[0].strip()
            if t.metric in allowed and stat not in allowed[t.metric]:
                raise ValueError("Агрегат не подходит метрике")
            if any(
                not re.fullmatch(r"[\w.-]+", k) or not re.fullmatch(r"[\w .-]+", v)
                for k, v in t.tags.items()
            ):
                raise ValueError("Недопустимые теги threshold")
