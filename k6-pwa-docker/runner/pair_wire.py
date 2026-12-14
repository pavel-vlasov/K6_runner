"""Wire format shared by the loopback launcher and the runner (protocol v1)."""

import base64
import hashlib
import json
import re

import opaque_ke_py as opaque
from cryptography import x509
from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.kdf.hkdf import HKDF

SUITE = b"k6-run-console/pair/v1"
USERNAME = SUITE + b"/operator"
PREFIX = "/api/v1/pair/"
API_PATH = re.compile(
    r"/(?:pair-close|auth/(?:login|logout)|health|capabilities|runs(?:/[a-f0-9-]{36}(?:/(?:config|copy|output|stop|control|summary|report|dashboard))?)?)(?:\?(?:afterSeq|limit)=[0-9]+(?:&(?:afterSeq|limit)=[0-9]+)*)?"
)
MAX_WIRE = 16 * 1024 * 1024


def pack(data):
    return json.dumps(
        data, ensure_ascii=False, separators=(",", ":"), allow_nan=False
    ).encode()


def registration(password):
    setup = opaque.server_setup()
    start = opaque.client_registration_start(password)
    response = opaque.server_registration_start(setup, start.get_message(), USERNAME)
    upload = opaque.client_registration_finish(
        password, start.get_state(), response.get_message()
    )
    record = opaque.server_registration_finish(upload.get_message())
    return {
        "setup": bytes(setup.to_bytes()).hex(),
        "record": bytes(record.get_password_file()).hex(),
    }


def public_pin(cert):
    public = cert.public_key().public_bytes(
        serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo
    )
    return hashlib.sha256(public).hexdigest()


def peer_pin(der):
    return public_pin(x509.load_der_x509_certificate(der))


class Boxes:
    """Distinct authenticated-encryption keys for each direction of one OPAQUE login."""

    def __init__(self, shared):
        keys = HKDF(
            algorithm=hashes.SHA256(), length=64, salt=None, info=SUITE + b"/fernet"
        ).derive(bytes(shared))
        self.request = Fernet(base64.urlsafe_b64encode(keys[:32]))
        self.response = Fernet(base64.urlsafe_b64encode(keys[32:]))


def seal(cipher, body):
    return cipher.encrypt(pack(body)).decode("ascii")


def unseal(cipher, token):
    if not isinstance(token, str):
        raise ValueError("Invalid envelope")
    return json.loads(cipher.decrypt(token.encode("ascii")))
