"""Local PWA and its same-origin bridge. Compose publishes only on loopback."""

import argparse
import functools
import http.client
import json
import os
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


try:
    from pair_bridge import Bridge, BridgeError
    from runner.pair_wire import MAX_WIRE, pack
except ModuleNotFoundError as e:
    sys.exit(
        f"Локальному клиенту требуется {e.name}. Установите зависимости: python -m pip install -r requirements-ui.txt"
    )


class Shell(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".webmanifest": "application/manifest+json",
        ".js": "text/javascript",
    }

    def parse_request(self):
        if not super().parse_request():
            return False
        if self.headers.get("Host") not in self.server.allowed_hosts:
            self.send_error(403)
            return False
        return True

    def do_GET(self):
        if self.path != "/runtime.js":
            return super().do_GET()
        body = b"globalThis.k6ConsoleBridge = true;\n"
        self.send_response(200)
        self.send_header("Content-Type", "application/javascript")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        origin = "http://" + self.headers["Host"]
        if (
            self.path not in {"/bridge/pair", "/bridge/call", "/bridge/close"}
            or self.headers.get("Origin") != origin
            or self.headers.get("X-K6-Local") != "1"
            or self.headers.get_content_type() != "application/json"
        ):
            self.send_error(403)
            return
        try:
            self.connection.settimeout(30)
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= MAX_WIRE:
                raise BridgeError(413, "Недопустимый размер запроса")
            data = json.loads(self.rfile.read(size))
            if not isinstance(data, dict):
                raise ValueError()
            status, body = self.server.bridge.request(self.path, data, origin)
        except BridgeError as exc:
            status, body = exc.status, exc.payload
        except (ValueError, KeyError, TypeError, UnicodeError):
            status, body = (
                400,
                {"detail": "Некорректные данные или формат ответа runner."},
            )
        except (OSError, http.client.HTTPException):
            status, body = (
                502,
                {
                    "detail": "Нет связи с runner. Проверьте адрес, порт и доступность HTTPS."
                },
            )
        encoded = pack(body) if status != 204 else b""
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(encoded)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if encoded:
            self.wfile.write(encoded)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        if self.path == "/dashboard.html":
            # Opaque iframe, with no direct access to the runner or bridge.
            policy = (
                "default-src 'none'; frame-ancestors 'self'; base-uri 'none'; "
                "style-src 'unsafe-inline'; img-src data:; "
                "script-src 'self' 'sha256-MSK2pKfS1XmejEjB4/EA4bOv2rMIDuNfV5LUw5VQcoE=' "
                "'sha256-KI0/uwI6Xl9aoNCJgVB4WqhcE4+wx4JV7BuvdaCApz0='"
            )
        else:
            policy = (
                "default-src 'self'; connect-src 'self' https:; img-src 'self' data:; "
                "style-src 'self' 'unsafe-inline'; object-src 'none'; "
                "frame-ancestors 'none'; base-uri 'none'"
            )
        self.send_header("Content-Security-Policy", policy)
        super().end_headers()

    def list_directory(self, path):
        self.send_error(404)

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--no-browser", action="store_true")
    parser.add_argument("--container", action="store_true",
                        help="Listen on the container network with a loopback-only host port")
    args = parser.parse_args()
    bind = "0.0.0.0" if args.container else "127.0.0.1"
    public_port = int(os.environ.get("K6_CONSOLE_PUBLIC_PORT", "8780")) if args.container else 8780
    if not 1 <= public_port <= 65535:
        parser.error("PWA_PORT должен быть от 1 до 65535")
    suffix = "" if public_port == 80 else f":{public_port}"
    handler = functools.partial(
        Shell, directory=str(Path(__file__).resolve().parent / "pwa")
    )
    with ThreadingHTTPServer((bind, 8780), handler) as server:
        server.allowed_hosts = {"127.0.0.1" + suffix, "localhost" + suffix}
        state = (
            os.environ.get("K6_CONSOLE_STATE_DIR") or Path.home() / ".k6-run-console"
        )
        server.bridge = Bridge(state, container=args.container)
        url = f"http://127.0.0.1{suffix}/"
        print("k6 Run Console —", url, flush=True)
        if not args.no_browser:
            threading.Timer(0.25, webbrowser.open, args=[url]).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
