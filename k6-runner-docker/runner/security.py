import datetime as dt
import ipaddress
import json
import os
import secrets
from urllib.parse import urlsplit

from cryptography import x509
from cryptography.exceptions import InvalidKey
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.kdf.argon2 import Argon2id
from cryptography.x509.oid import ExtendedKeyUsageOID, NameOID


def origin(value):
    p = urlsplit(value)
    if (
        p.scheme not in ("http", "https")
        or not p.hostname
        or p.username
        or p.password
        or p.query
        or p.fragment
        or p.path not in ("", "/")
    ):
        raise ValueError(
            "Укажите origin полностью, включая протокол и нестандартный порт"
        )
    h = p.hostname.encode("idna").decode("ascii").lower()
    if ":" in h:
        h = f"[{h}]"
    port = p.port
    return f"{p.scheme}://{h}" + (
        f":{port}" if port and port != (443 if p.scheme == "https" else 80) else ""
    )


def write_private(path, data):
    tmp = path.with_name(path.name + "." + secrets.token_hex(4))
    with os.fdopen(
        os.open(tmp, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600), "wb"
    ) as stream:
        stream.write(data)
    os.replace(tmp, path)


def credentials(folder):
    path = folder / "credentials.json"
    try:
        return json.loads(path.read_bytes())
    except FileNotFoundError:
        return {"phc": (folder / "password.phc").read_text().strip()}


def set_password(folder, password):
    from .pair_wire import registration

    if len(password) < 12:
        raise ValueError("Используйте пароль из 12 или более символов")
    kdf = Argon2id(
        salt=os.urandom(16), length=32, iterations=3, lanes=2, memory_cost=65536
    )
    secret = password.encode()
    record = {"phc": kdf.derive_phc_encoded(secret), "pair": registration(secret)}
    write_private(folder / "credentials.json", json.dumps(record).encode())
    (folder / "password.phc").unlink(missing_ok=True)


def verify_password(phc, password):
    try:
        Argon2id.verify_phc_encoded(password.encode(), phc)
        return True
    except (InvalidKey, ValueError):
        return False


def initialize(folder, address, targets, password, binary="k6", port=8443):
    ip = ipaddress.ip_address(address)
    targets = list(dict.fromkeys(origin(x) for x in targets))
    if not targets or not 1 <= port <= 65535:
        raise ValueError("Укажите разрешённый API и порт runner")
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    if any(folder.iterdir()):
        raise ValueError(
            "Для init требуется пустой каталог. Сменить пароль можно командой password set."
        )
    set_password(folder, password)
    issue_certificate(folder, address)
    settings = dict(
        host="0.0.0.0" if ip.version == 4 else "::",
        port=port,
        k6=binary,
        slots=4,
        maxVUs=250,
        logBudgetMiB=256,
        stopTimeout=10,
        sessionHours=8,
        targetOrigins=targets,
        origins=["http://127.0.0.1:8780", "http://localhost:8780"],
    )
    write_private(folder / "runner.json", json.dumps(settings, indent=2).encode())


def issue_certificate(folder, address, leaf_key=None):
    ca_key = ec.generate_private_key(ec.SECP256R1())
    if leaf_key is None:
        leaf_key = ec.generate_private_key(ec.SECP256R1())
    ca_name = x509.Name(
        [x509.NameAttribute(NameOID.COMMON_NAME, "k6 Runner " + address + " local CA")]
    )
    now = dt.datetime.now(dt.timezone.utc)

    def cert(name, key, days):
        return (
            x509.CertificateBuilder()
            .subject_name(name)
            .issuer_name(ca_name)
            .public_key(key.public_key())
            .serial_number(x509.random_serial_number())
            .not_valid_before(now - dt.timedelta(minutes=5))
            .not_valid_after(now + dt.timedelta(days=days))
        )

    ca = (
        cert(ca_name, ca_key, 3650)
        .add_extension(x509.BasicConstraints(ca=True, path_length=0), True)
        .add_extension(
            x509.KeyUsage(False, False, False, False, False, True, True, False, False),
            True,
        )
        .sign(ca_key, hashes.SHA256())
    )
    leaf = (
        cert(
            x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, address)]), leaf_key, 365
        )
        .add_extension(x509.BasicConstraints(ca=False, path_length=None), True)
        .add_extension(
            x509.SubjectAlternativeName(
                [x509.IPAddress(ipaddress.ip_address(address))]
            ),
            False,
        )
        .add_extension(x509.ExtendedKeyUsage([ExtendedKeyUsageOID.SERVER_AUTH]), False)
        .sign(ca_key, hashes.SHA256())
    )
    pem = serialization.Encoding.PEM
    (folder / "runner-ca.crt").write_bytes(ca.public_bytes(pem))
    (folder / "server.crt").write_bytes(leaf.public_bytes(pem))
    write_private(
        folder / "server.key",
        leaf_key.private_bytes(
            pem, serialization.PrivateFormat.PKCS8, serialization.NoEncryption()
        ),
    )
