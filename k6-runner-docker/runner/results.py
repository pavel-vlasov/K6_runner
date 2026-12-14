"""Per-run k6 1.8.0 output. Only the owner can request these via the run API."""

import base64
import json
import re

import httpx
from fastapi import HTTPException


PAGE = 512 * 1024
START = re.compile(rb"(?m)^  \xe2\x96\x88 (THRESHOLDS|TOTAL RESULTS)\s*$")
END = re.compile(rb"(?m)^running \(")


def summary_text(output, thresholds):
    # Read backwards to avoid copying the entire stdout of a verbose run.
    tail = []
    following = b""
    for stream, chunk in reversed(output):
        if stream != "stdout":
            continue
        tail.append(chunk)
        match = START.search(chunk + following)
        if match and (not thresholds or match[1] == b"THRESHOLDS"):
            break
        following = (chunk + following)[:64]
    else:
        return ""
    data = b"".join(reversed(tail))
    start = START.search(data)
    end = END.search(data, start.end())
    return data[start.start():end.start() if end else None].rstrip().decode("utf-8", "replace")


def read_results(folder, output, thresholds):
    raw = summary_text(output, thresholds)
    try:
        result = json.loads((folder / "summary.json").read_bytes())
        metrics = result["metrics"]
        groups = result["root_group"]
    except (OSError, ValueError, TypeError, KeyError):
        # A forced stop may leave a partial file.
        metrics, groups = {}, {}
    summary = b""
    if metrics or raw:
        # Never forward setup_data. With OAuth that includes the actual bearer token.
        summary = json.dumps(
            {"metrics": metrics, "root_group": groups, "raw": raw},
            ensure_ascii=False, separators=(",", ":"), allow_nan=False,
        ).encode()
    try:
        report = (folder / "report.html").read_bytes()
        if not report.rstrip().endswith(b"</html>"):
            report = b""
    except OSError:
        report = b""
    return summary, report, metrics


def artifact_page(data, offset):
    if not data:
        raise HTTPException(404, "Результат недоступен")
    if not 0 <= offset < len(data):
        raise HTTPException(422, "Недопустимый курсор")
    part = data[offset:offset + PAGE]
    return {"payload": base64.b64encode(part).decode(), "next": offset + len(part), "size": len(data)}


class Dashboard:
    def __init__(self):
        self.generation = 0
        self.clear()

    def clear(self):
        self.generation += 1
        self.events = []
        self.size = 0
        self.samples = 0

    def append(self, event, data):
        if event not in {"config", "param", "metric", "start", "snapshot", "cumulative", "threshold"}:
            return
        self.events.append((event, data))
        self.size += len(data.encode())
        if event == "snapshot":
            self.samples += 1

    def page(self, offset):
        if offset < 0:
            raise HTTPException(422, "Недопустимый курсор")
        items = []
        size = 0
        # k6 adds the VU series on its second sample. Deliver these initial
        # samples together so the native chart starts with all its axes.
        if self.samples >= 2:
            for item in self.events[offset:offset + 512]:
                items.append(item)
                size += len(item[1])
                if size >= PAGE:
                    break
        return dict(events=items, generation=self.generation, next=offset + len(items), last=len(self.events))


async def native_dashboard(http, port):
    # These are the two static assets served by the pinned Grafana k6 1.8.0
    # binary. Neither a caller-supplied URL nor a general proxy is accepted.
    base = f"http://127.0.0.1:{port}/ui/assets/"
    try:
        js = await http.get(base + "index-CGQSjC8K.js")
        css = await http.get(base + "index-Bjd4tSYO.css")
        return {"js": js.raise_for_status().text, "css": css.raise_for_status().text}
    except httpx.HTTPError as exc:
        raise HTTPException(503, "k6 Web Dashboard временно недоступен") from exc
