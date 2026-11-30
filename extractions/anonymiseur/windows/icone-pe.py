"""Installer ou contrôler le groupe d'icônes du paquet Windows (bibliothèque standard)."""
import argparse
from contextlib import contextmanager
import ctypes as ct
from ctypes import wintypes as win
from pathlib import Path
import struct

kernel = ct.WinDLL("kernel32", use_last_error=True)
PTR = ct.c_void_p
RT_ICON, RT_GROUP_ICON, EN_US = 3, 14, 1033
HEADER = struct.Struct("<HHH")
ICON_ENTRY = struct.Struct("<BBBBHHII")
GROUP_ENTRY = struct.Struct("<BBBBHHIH")


def api(name, result, *args):
    func = getattr(kernel, name)
    func.restype, func.argtypes = result, args
    return func


load = api("LoadLibraryExW", PTR, win.LPCWSTR, PTR, win.DWORD)
free = api("FreeLibrary", win.BOOL, PTR)
find = api("FindResourceExW", PTR, PTR, PTR, PTR, win.WORD)
lock = api("LockResource", PTR, PTR)
load_res = api("LoadResource", PTR, PTR, PTR)
size_of = api("SizeofResource", win.DWORD, PTR, PTR)
begin = api("BeginUpdateResourceW", PTR, win.LPCWSTR, win.BOOL)
update = api("UpdateResourceW", win.BOOL, PTR, PTR, PTR, win.WORD, PTR, win.DWORD)
finish = api("EndUpdateResourceW", win.BOOL, PTR, win.BOOL)


def checked(value):
    if not value:
        raise ct.WinError(ct.get_last_error())
    return value


@contextmanager
def resource_module(exe):
    # AS_DATAFILE | AS_IMAGE_RESOURCE : l'inspection ne lance pas le programme.
    module = checked(load(str(exe.resolve()), None, 0x22))
    try:
        yield module
    finally:
        free(module)


def resource(module, kind, name):
    ptr = ct.cast(ct.c_wchar_p(name), PTR) if isinstance(name, str) else name
    entry = checked(find(module, kind, ptr, EN_US))
    length = checked(size_of(module, entry))
    address = checked(lock(checked(load_res(module, entry))))
    return ct.string_at(address, length)


def entries(data, layout):
    reserved, kind, count = HEADER.unpack_from(data)
    if (reserved, kind) != (0, 1) or not 1 <= count <= 256:
        raise ValueError("Répertoire d’icônes invalide")
    return [layout.unpack_from(data, HEADER.size + i * layout.size) for i in range(count)]


def read_ico(path):
    data = path.read_bytes()
    icons = []
    for *fields, length, offset in entries(data, ICON_ENTRY):
        payload = data[offset:offset+length]
        if len(payload) != length or not length:
            raise ValueError("Trame ICO tronquée")
        icons.append((tuple(fields), payload))
    return icons


def read_group(exe, name):
    with resource_module(exe) as module:
        group = entries(resource(module, RT_GROUP_ICON, name), GROUP_ENTRY)
        icons = []
        for *fields, length, ident in group:
            pixels = resource(module, RT_ICON, ident)
            if len(pixels) != length:
                raise ValueError("Taille de la ressource d’icône incohérente")
            icons.append((tuple(fields), pixels))
        return icons


def embed(exe, icons):
    # L'archive Electron, vérifiée par SHA-256 par le build, contient un seul
    # groupe n° 1, langue 1033, et quatre images numérotées 1 à 4.
    with resource_module(exe) as module:
        group = entries(resource(module, RT_GROUP_ICON, 1), GROUP_ENTRY)
        if [item[-1] for item in group] != [1, 2, 3, 4] or len(icons) < len(group):
            raise ValueError("Disposition inattendue dans l’exécutable Electron de départ")
    handle = checked(begin(str(exe.resolve()), False))
    directory = bytearray(HEADER.pack(0, 1, len(icons)))

    def write(kind, ident, data):
        buf = ct.create_string_buffer(data)
        checked(update(handle, kind, ident, EN_US, buf, len(data)))

    try:
        for ident, (fields, data) in enumerate(icons, 1):
            write(RT_ICON, ident, data)
            directory.extend(GROUP_ENTRY.pack(*fields, len(data), ident))
        write(RT_GROUP_ICON, 1, bytes(directory))
    except BaseException:
        finish(handle, True)
        raise
    checked(finish(handle, False))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("operation", choices=["integrer", "verifier-app", "verifier-setup"])
    parser.add_argument("exe", type=Path)
    parser.add_argument("ico", type=Path)
    args = parser.parse_args()
    icons = read_ico(args.ico)
    if args.operation == "integrer":
        embed(args.exe, icons)
    group = "MAINICON" if args.operation == "verifier-setup" else 1
    actual = read_group(args.exe, group)
    # Inno peut réordonner les tailles dans MAINICON.
    if sorted(actual) != sorted(icons):
        sizes = [fields[0] or 256 for fields, _ in actual]
        raise ValueError(f"Groupe {group} différent du fichier ICO : {sizes}")
    print(args.exe.name, group, [fields[0] or 256 for fields, _ in actual])


if __name__ == "__main__":
    main()
