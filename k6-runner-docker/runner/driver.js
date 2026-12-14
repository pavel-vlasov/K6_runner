// The parent replaces this one marker with base64-encoded JSON data (never code).
import http from "k6/http";
import { sha256 } from "k6/crypto";
import execution from "k6/execution";
import encoding from "k6/encoding";
import { check } from "k6";
import { Counter, Rate, Trend } from "k6/metrics";

const cfg = JSON.parse(encoding.b64decode("__RUN_DATA__", "std", "s"));
const fullHttp = cfg.logging === "full";
const jsonChecks = new Set(
  cfg.checks.filter((c) => c.field === "json").map((c) => c.step),
);
const count = new Counter("load_reqs"),
  failed = new Rate("load_failed"),
  duration = new Trend("load_duration", true);
const responses = {
  2: new Counter("load_http_2xx"),
  4: new Counter("load_http_4xx"),
  5: new Counter("load_http_5xx"),
};
const otherResponses = new Counter("load_http_other");
const thresholds = {};
for (const item of cfg.thresholds) {
  const tags = Object.entries(item.tags)
    .map(([k, v]) => k + ":" + v)
    .join(",");
  const key = item.metric + (tags ? "{" + tags + "}" : "");
  (thresholds[key] ||= []).push({
    threshold: item.expression,
    abortOnFail: item.abortOnFail,
  });
}
export const options = {
  scenarios: { [cfg.scenarioKey]: cfg.load },
  thresholds,
  setupTimeout: cfg.setupAuth.timeout,
  systemTags: [
    "status",
    "method",
    "name",
    "scenario",
    "expected_response",
    "check",
    "group",
  ],
};

function expand(s, vars) {
  return String(s).replace(/\{\{([\w.-]+)\}\}/g, (_, k) => {
    if (!Object.hasOwn(vars, k)) throw Error("Unknown variable: " + k);
    return vars[k];
  });
}
function dataAt(x, path) {
  for (const k of path
    .replace(/^\$\.?/, "")
    .replace(/\[(\d+)\]/g, ".$1")
    .split(".")
    .filter(Boolean))
    x = x?.[k];
  return x;
}
function jsonBody(value, vars) {
  if (typeof value === "string") return expand(value, vars);
  if (Array.isArray(value)) return value.map((x) => jsonBody(x, vars));
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, jsonBody(v, vars)]),
    );
  return value;
}
function bearer(value) {
  const token = String(value ?? "")
    .trim()
    .replace(/^Bearer[ \t]+/i, "")
    .trim();
  if (!token || /\s/.test(token) || /^Bearer$/i.test(token))
    throw Error("Invalid or missing Bearer token");
  return "Bearer " + token;
}

function authorization(step, vars, setup) {
  const auth = setup ? cfg.setupAuth : step.auth;
  const mode = setup ? (auth.basic ? "basic" : "none") : auth.mode;
  if (mode === "off") return { source: "none" };
  if (mode === "oauth")
    return { source: "oauth", value: bearer(vars["setup.access_token"]) };
  if (mode === "bearer")
    return { source: "bearer", value: bearer(expand(auth.token, vars)) };

  const enabled = (h) => h.enabled && h.key.toLowerCase() === "authorization";
  const local = step.headers.find(enabled);
  const entry = local || (!setup && cfg.headers.find(enabled));
  if (entry) {
    // Older drafts used this template before OAuth became a step mode.
    if (
      !setup &&
      /^Bearer[ \t]+\{\{setup\.access_token\}\}$/i.test(entry.value.trim())
    )
      return { source: "oauth", value: bearer(vars["setup.access_token"]) };
    return {
      source: local ? "manual" : "shared",
      value: expand(entry.value, vars),
    };
  }
  if (mode === "basic") {
    const pair = expand(auth.user, vars) + ":" + expand(auth.password, vars);
    return { source: "basic", value: "Basic " + encoding.b64encode(pair) };
  }
  if (!setup && mode === "none" && cfg.setupAuth.enabled)
    return { source: "oauth", value: bearer(vars["setup.access_token"]) };
  return { source: "none" };
}

// Cache the comparison per step and VU, so it costs one hash for a static
// header and catches any change before credentials are sent to the API.
const checkedInput = new Map();
function verifyInput(step, auth) {
  const digest = step.auth.inputSHA256;
  if (!digest) return;
  if (!auth.value) throw Error("Authorization missing after PWA input");
  if (checkedInput.get(step) !== auth.value) {
    if (sha256(auth.value, "hex") !== digest)
      throw Error("Authorization differs from PWA input");
    checkedInput.set(step, auth.value);
  }
  auth.inputMatched = true;
}

function authDiagnostic(response, auth) {
  const headers = response.request?.headers;
  if (!headers) return " auth=" + auth.source + " header=unavailable";
  const sent = headers.Authorization ?? headers.authorization;
  const values = Array.isArray(sent) ? sent : sent == null ? [] : [sent];
  const state =
    values.length === 0
      ? "absent"
      : values.length === 1 && values[0] === auth.value
        ? "match"
        : "mismatch";
  return (
    " auth=" +
    auth.source +
    " header=" +
    state +
    (auth.inputMatched ? " input=match" : "")
  );
}

// The runner joins these bodies to k6's native header dumps per VU. Binary
// responses give us decompressed bytes and keep response.json() available.
function debugBody(kind, body, details) {
  console.log(
    "HTTP_BODY " +
      JSON.stringify({
        vu: __VU,
        kind,
        body: body == null ? "" : encoding.b64encode(body),
        ...details,
      }),
  );
}

function makeRequest(step, vars, setup) {
  const discard =
    cfg.runtime?.discardResponseBodies &&
    !setup &&
    !jsonChecks.has("") &&
    !jsonChecks.has(step.name);
  const responseType = discard ? "none" : fullHttp ? "binary" : "text";
  const input =
    step.url ||
    cfg.baseURL.replace(/\/$/, "") + "/" + step.path.replace(/^\//, "");
  let url = expand(input, vars).split("#")[0];
  const pairs = (rows) =>
    rows.filter((r) => r.enabled).map((r) => [r.key, expand(r.value, vars)]);
  const encode = (rows) =>
    pairs(rows)
      .map(([k, v]) => encodeURIComponent(k) + "=" + encodeURIComponent(v))
      .join("&");
  const query = encode(step.query);
  if (query) url += (url.includes("?") ? "&" : "?") + query;
  const headers = {};
  const rows = setup ? step.headers : [...cfg.headers, ...step.headers];
  for (const h of rows) {
    const key = h.key.toLowerCase();
    if (h.enabled && key !== "authorization")
      headers[key] = expand(h.value, vars);
  }
  const auth = authorization(step, vars, setup);
  if (!setup) verifyInput(step, auth);
  if (auth.value !== undefined) {
    if (!auth.value.trim() || /[\r\n]/.test(auth.value))
      throw Error("Invalid Authorization header");
    headers.Authorization = auth.value;
  }
  if (!setup && step.auth.mode === "client-id") {
    headers.client_id = expand(step.auth.user, vars);
    headers.client_secret = expand(step.auth.password, vars);
  }
  if (step.correlation)
    headers["correlation-id"] = globalThis.crypto.randomUUID();
  const b = step.body;
  let body = null;
  if (b.mode === "raw") {
    body = expand(b.text, vars);
    headers["content-type"] ||= "text/plain";
  }
  if (b.mode === "json") {
    body = JSON.stringify(jsonBody(JSON.parse(b.text), vars));
    headers["content-type"] ||= "application/json";
  }
  if (b.mode === "form") {
    body = encode(b.rows).replace(/%20/g, "+");
    headers["content-type"] ||= "application/x-www-form-urlencoded";
  }
  if (b.mode === "multipart") {
    // Multipart with arbitrary repeated keys, text fields and binary data.
    const boundary = "k6-" + globalThis.crypto.randomUUID(),
      pieces = [];
    const bytes = (s) =>
      new Uint8Array(encoding.b64decode(encoding.b64encode(s)));
    const quote = (s) => String(s).replace(/["\r\n]/g, "_");
    for (const part of b.rows.filter((r) => r.enabled)) {
      let head =
        "--" +
        boundary +
        '\r\nContent-Disposition: form-data; name="' +
        quote(part.key) +
        '"';
      if (part.filename)
        head +=
          '; filename="' +
          quote(part.filename) +
          '"\r\nContent-Type: ' +
          quote(part.mime);
      pieces.push(
        bytes(head + "\r\n\r\n"),
        part.filename
          ? new Uint8Array(encoding.b64decode(part.value))
          : bytes(expand(part.value, vars)),
        bytes("\r\n"),
      );
    }
    pieces.push(bytes("--" + boundary + "--\r\n"));
    const buffer = new Uint8Array(pieces.reduce((n, x) => n + x.length, 0));
    let offset = 0;
    for (const p of pieces) {
      buffer.set(p, offset);
      offset += p.length;
    }
    body = buffer.buffer;
    headers["content-type"] = "multipart/form-data; boundary=" + boundary;
  }
  let method = step.method;
  const tags = {
    ...step.tags,
    name: step.name,
    phase: setup ? "setup" : "load",
  };
  const getOrigin = (u) => {
    const m =
      /^(https?):\/\/(\[[0-9a-f:]+\]|[a-z0-9.-]+)(?::([0-9]+))?(?=[/?#]|$)/i.exec(
        u,
      );
    if (!m || /[\\\u0000-\u0020]/.test(u))
      throw Error("Invalid HTTP URL in " + step.name);
    const scheme = m[1].toLowerCase(),
      port = Number(m[3] || (scheme === "https" ? 443 : 80));
    return (
      scheme +
      "://" +
      m[2].toLowerCase() +
      ((scheme === "https" && port === 443) ||
      (scheme === "http" && port === 80)
        ? ""
        : ":" + port)
    );
  };
  for (let n = 0; ; n++) {
    const current = getOrigin(url);
    if (!cfg.allowedOrigins.includes(current))
      throw Error("Target origin blocked: " + step.name);
    if (fullHttp) debugBody("request", body, { url });
    const response = http.request(method, url, body, {
      headers,
      timeout: step.timeout,
      redirects: 0,
      responseType,
      tags,
    });
    if (fullHttp) {
      debugBody("response", response.body, {
        discarded: discard,
        status: response.status,
        duration: response.timings.duration,
        auth: authDiagnostic(response, auth),
        error: response.error,
      });
    }
    // Count each load request, including redirects and attempts without an HTTP status.
    if (!setup) {
      const bucket =
        responses[Math.floor(response.status / 100)] || otherResponses;
      bucket.add(1);
    }
    const location = response.headers.Location;
    if (
      n >= step.redirects ||
      ![301, 302, 303, 307, 308].includes(response.status) ||
      !location
    )
      return { response, auth };
    const clean = url.split(/[?#]/)[0],
      base = url.match(/^https?:\/\/[^/?#]+/i)[0];
    const next = /^https?:\/\//i.test(location)
      ? location
      : location.startsWith("//")
        ? url.split(":")[0] + ":" + location
        : location.startsWith("/")
          ? base + location
          : location.startsWith("?")
            ? clean + location
            : (clean === base
                ? base + "/"
                : clean.slice(0, clean.lastIndexOf("/") + 1)) + location;
    if (getOrigin(next) !== current)
      throw Error("Cross-origin redirect blocked: " + step.name);
    if (
      (response.status === 303 && method !== "HEAD") ||
      ([301, 302].includes(response.status) && method === "POST")
    ) {
      method = "GET";
      body = null;
      delete headers["content-type"];
    }
    url = next.split("#")[0];
  }
}
const variables = { ...(cfg.load.env || {}), ...cfg.variables };
export function setup() {
  if (!cfg.setupAuth.enabled) return {};
  const { response: r } = makeRequest(cfg.setupAuth.request, variables, true);
  if (
    cfg.setupAuth.status
      ? r.status !== cfg.setupAuth.status
      : r.status < 200 || r.status >= 300
  )
    throw Error("OAuth setup: HTTP " + r.status);
  let token;
  try {
    token = dataAt(r.json(), cfg.setupAuth.tokenPath);
  } catch (_) {
    throw Error("OAuth setup: invalid JSON");
  }
  if (typeof token !== "string" || !token)
    throw Error("OAuth setup: empty token or invalid token path");
  const data = { "setup.access_token": token };
  for (const [key, path] of [
    ["token_type", cfg.setupAuth.tokenTypePath],
    ["expires_in", cfg.setupAuth.expiresInPath],
  ])
    if (path) data["setup." + key] = dataAt(r.json(), path) ?? "";
  return data;
}
function pass(c, r) {
  let actual = r.status;
  if (c.field === "json") {
    try {
      actual = dataAt(r.json(), c.path);
    } catch (_) {
      return false;
    }
  }
  if (c.op === "==") return String(actual) === c.value;
  if (c.op === "!=") return String(actual) !== c.value;
  const a = Number(actual),
    b = Number(c.value);
  return c.op === ">"
    ? a > b
    : c.op === "<"
      ? a < b
      : c.op === ">="
        ? a >= b
        : a <= b;
}
function iteration(data) {
  const vars = { ...variables, ...data };
  for (const s of cfg.requests.filter((r) => r.enabled)) {
    const { response: r, auth } = makeRequest(s, vars, false),
      bad = r.status < 200 || r.status >= 400;
    const tags = { ...s.tags, name: s.name, phase: "load" };
    count.add(1, tags);
    failed.add(bad, tags);
    duration.add(r.timings.duration, tags);
    for (const c of cfg.checks.filter((c) => !c.step || c.step === s.name))
      check(
        r,
        {
          [s.name + " " + c.field + " " + c.path + " " + c.op + " " + c.value]:
            () => pass(c, r),
        },
        tags,
      );
    if (cfg.logging === "all" || (cfg.logging === "failed" && bad)) {
      const cid =
        r.request.headers["Correlation-Id"] ||
        r.request.headers["correlation-id"] ||
        "";
      console.log(
        s.name +
          " " +
          s.method +
          " status=" +
          r.status +
          " duration=" +
          r.timings.duration +
          "ms" +
          authDiagnostic(r, auth) +
          (cid ? " Correlation-Id=" + cid : ""),
      );
    }
  }
}

export default function (data) {
  try {
    iteration(data);
  } catch (error) {
    execution.test.abort("Ошибка исполнения HTTP-шага: " + error.message);
  }
}
