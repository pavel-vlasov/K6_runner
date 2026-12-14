"""Local installation check. Serves three fixed endpoints on loopback."""

import argparse
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class API(BaseHTTPRequestHandler):
    def answer(self):
        path = self.path.partition("?")[0]
        if self.command == "POST" and path == "/oauth/token":
            status, data = (
                200,
                {
                    "access_token": "demo-local-token",
                    "token_type": "Bearer",
                    "expires_in": 3600,
                },
            )
        elif path == "/health":
            status, data = 200, {"ok": True}
        elif path == "/items":
            status = (
                200
                if self.headers.get("Authorization") == "Bearer demo-local-token"
                else 401
            )
            data = (
                {"ok": status == 200, "items": [{"id": 1}]}
                if status == 200
                else {"error": "unauthorized"}
            )
        else:
            status, data = 404, {"error": "not found"}
        self.rfile.read(int(self.headers.get("Content-Length", 0)))
        payload = json.dumps(data).encode()
        self.send_response(status)
        if self.headers.get("Host"):
            self.send_header("X-Received-Host", self.headers["Host"])
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        try:
            self.wfile.write(payload)
        except (BrokenPipeError, ConnectionResetError):
            pass

    do_GET = answer
    do_POST = answer

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--port", type=int, default=8090)
    p.add_argument("--bind", default="127.0.0.1")
    args = p.parse_args()
    with ThreadingHTTPServer((args.bind, args.port), API) as server:
        print(f"Demo API on http://{args.bind}:{args.port}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
