"""Create the unpacked Chrome distribution from extension/ with stable metadata."""
import hashlib
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parents[1]
source = root / "extension"
manifest = json.loads((source / "manifest.json").read_text(encoding="utf-8"))
version = manifest["version"]
assert version == json.loads((root / "package.json").read_text(encoding="utf-8"))["version"]
target = root / "dist" / f"Galaxy-zh-v{version}.zip"
target.parent.mkdir(exist_ok=True)
files = sorted(file for file in source.rglob("*") if file.is_file())
allowed = {".js", ".css", ".html", ".png", ".svg", ".txt", ".json"}
with ZipFile(target, "w") as archive:
    for file in files:
        assert not file.is_symlink() and file.suffix in allowed
        name = file.relative_to(source).as_posix()
        assert not any(part.startswith(".") for part in name.split("/"))
        info = ZipInfo(name, (2026, 12, 19, 0, 0, 0))
        info.create_system = 3
        info.external_attr = 0o100644 << 16
        archive.writestr(info, file.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)
with ZipFile(target) as archive:
    assert archive.testzip() is None
    assert json.loads(archive.read("manifest.json")) == manifest
    for file in files:
        assert archive.read(file.relative_to(source).as_posix()) == file.read_bytes()
digest = hashlib.sha256(target.read_bytes()).hexdigest()
(target.parent / (target.name + ".sha256")).write_bytes(f"{digest}  {target.name}\n".encode("ascii"))
print(f"{target.name}  {len(files)} files  {target.stat().st_size} bytes  sha256={digest}")
