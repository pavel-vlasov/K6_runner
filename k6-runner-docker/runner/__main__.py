import argparse
import getpass
import json
from pathlib import Path

from .api import serve_https
from .security import credentials, initialize, origin, set_password


def main():
    parser = argparse.ArgumentParser(description="Сервер k6 Run Console")
    parser.add_argument("--config-dir", type=Path, default=Path("runner-config"))
    commands = parser.add_subparsers(dest="command", required=True)
    init = commands.add_parser("init")
    init.add_argument("--ip", required=True)
    init.add_argument(
        "--allow-target", action="append", required=True, metavar="ORIGIN"
    )
    init.add_argument("--k6", default="k6")
    init.add_argument("--port", type=int, default=8443)
    commands.add_parser("password").add_argument("operation", choices=["set"])
    commands.add_parser("serve")
    args = parser.parse_args()
    folder = args.config_dir
    try:
        if args.command in ("init", "password"):
            pw = getpass.getpass("Пароль runner (минимум 12 символов): ")
            if pw != getpass.getpass("Повторите пароль: "):
                parser.error("Пароли различаются")
            if args.command == "init":
                initialize(folder, args.ip, args.allow_target, pw, args.k6, args.port)
            else:
                if not (folder / "runner.json").is_file():
                    parser.error("Сначала выполните init")
                set_password(folder, pw)
            print("Готово.", folder.resolve())
            return
        cfg = json.loads((folder / "runner.json").read_text())
        cfg["targetOrigins"] = [origin(x) for x in cfg["targetOrigins"]]
        credentials(folder)
        serve_https(folder, cfg, folder / "server.crt", folder / "server.key")
    except (OSError, ValueError, KeyError) as error:
        parser.exit(2, f"Ошибка настройки runner: {error}\n")


if __name__ == "__main__":
    main()
