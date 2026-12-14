"""OS containment for k6 children. Linux exec helper also handles parent death."""

import ctypes
import os
import signal
import sys


def windows_job(process):
    if os.name != "nt":
        return None
    from ctypes import wintypes as w

    kernel = ctypes.WinDLL("kernel32", use_last_error=True)

    class Basic(ctypes.Structure):
        _fields_ = [
            ("processTime", ctypes.c_longlong),
            ("jobTime", ctypes.c_longlong),
            ("flags", w.DWORD),
            ("min", ctypes.c_size_t),
            ("max", ctypes.c_size_t),
            ("active", w.DWORD),
            ("affinity", ctypes.c_size_t),
            ("priority", w.DWORD),
            ("schedule", w.DWORD),
        ]

    class Extended(ctypes.Structure):
        _fields_ = [
            ("basic", Basic),
            ("io", ctypes.c_ulonglong * 6),
            ("limits", ctypes.c_size_t * 4),
        ]

    create = kernel.CreateJobObjectW
    create.argtypes = [ctypes.c_void_p, w.LPCWSTR]
    create.restype = w.HANDLE
    setinfo = kernel.SetInformationJobObject
    setinfo.argtypes = [w.HANDLE, ctypes.c_int, ctypes.c_void_p, w.DWORD]
    assign = kernel.AssignProcessToJobObject
    assign.argtypes = [w.HANDLE, w.HANDLE]
    close = kernel.CloseHandle
    close.argtypes = [w.HANDLE]
    handle = create(None, None)
    if not handle:
        raise ctypes.WinError(ctypes.get_last_error())
    limits = Extended()
    limits.basic.flags = 0x2000
    if not setinfo(
        handle, 9, ctypes.byref(limits), ctypes.sizeof(limits)
    ) or not assign(handle, int(process._handle)):
        err = ctypes.get_last_error()
        close(handle)
        raise ctypes.WinError(err)
    return lambda: close(handle)


if __name__ == "__main__":
    parent = int(sys.argv[1])
    if (
        ctypes.CDLL(None, use_errno=True).prctl(1, signal.SIGKILL, 0, 0, 0) != 0
        or os.getppid() != parent
    ):
        sys.exit(125)
    os.execv(sys.argv[2], sys.argv[2:])
