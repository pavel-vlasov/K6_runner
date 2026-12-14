"""Join k6's HTTP header traces to the driver's lossless body events."""

import base64
import io
import json


def body_text(encoded):
    if not encoded:
        return "Body (0 bytes)"
    raw = base64.b64decode(encoded, validate=True)
    if b"\0" not in raw:
        try:
            return f"Body ({len(raw)} bytes)\n" + raw.decode("utf-8")
        except UnicodeDecodeError:
            pass
    return f"Body ({len(raw)} bytes, Base64)\n" + encoded


def render(header, data):
    message = header["msg"].rstrip("\r\n")
    direction, _, fields = message.partition("\n")
    phase = "setup" if header.get("group") == "::setup" else "load"
    context = (
        f'{header["time"]} {phase} {header.get("name", "")} '
        f'vu={header["vu"]} iter={header["iter"]} request_id={header["request_id"]}'
    )
    if data is None:
        detail = "Body unavailable (interrupted)"
    else:
        if data["kind"] == "request":
            context += f'\nURL: {data["url"]}'
        else:
            context += f'\nstatus={data["status"]} duration={data["duration"]}ms{data["auth"]}'
            if data.get("error"):
                context += "\n" + data["error"]
        detail = "Body discarded (--discard-response-bodies)" if data.get("discarded") else body_text(data["body"])
    return f'{direction} {context}\n{fields}\n\n{detail}\n\n'.encode()


def http_output(pipe):
    # The driver makes synchronous calls. For each VU, including setup (0),
    # the order is request body, request headers, response headers, response body.
    # Other VUs can interleave freely. Each redirect has its own request_id.
    pending = {}
    with io.BufferedReader(pipe) as reader:
        for line in reader:
            try:
                event = json.loads(line)
                msg = event.get("msg", "")
                if event.get("source") == "console" and msg.startswith("HTTP_BODY "):
                    data = json.loads(msg.removeprefix("HTTP_BODY "))
                    vu = data["vu"]
                    if data["kind"] == "request":
                        pending[vu] = data
                    else:
                        header = pending.pop(vu)
                        if header["msg"].startswith("Request:"):
                            # DNS, connect and timeout errors have no response headers.
                            header = {**header, "msg": "Response:\n(no HTTP response)"}
                        yield render(header, data)
                elif event.get("source") == "http-debug":
                    vu = event["vu"]
                    if msg.startswith("Request:"):
                        yield render(event, pending.pop(vu, None))
                    pending[vu] = event
                else:
                    yield line
            except (ValueError, KeyError, TypeError, AttributeError):
                # Preserve unexpected native output, including a partial final line.
                yield line
    for entry in pending.values():
        if entry.get("msg", "").startswith("Response:"):
            yield render(entry, None)
