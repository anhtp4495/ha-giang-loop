#!/usr/bin/env python3
"""Generate the static gallery manifest used by the website.

Run from the repository root:
    python tools/generate_gallery_manifest.py
"""

import json
from pathlib import Path

IMAGE_ROOT = Path("assets/images")
OUTPUT = Path("assets/data/gallery-manifest.json")
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".heic"}


def image_group_key(image_path: Path):
    """Keep numbered images grouped numerically and other names by stem."""
    stem = image_path.stem
    if stem.isdigit():
        return ("number", int(stem))
    return ("name", stem.casefold())


def image_priority(image_path: Path):
    """Prefer JPEG over HEIC when both formats share the same filename."""
    extension = image_path.suffix.lower()
    if extension == ".jpg":
        return 0
    if extension == ".jpeg":
        return 1
    return 2


def image_sort_key(image_path: Path):
    """List numbered images first, followed by other filenames alphabetically."""
    group_key = image_group_key(image_path)
    if group_key[0] == "number":
        return (0, group_key[1], image_path.name.casefold())
    return (1, group_key[1], image_path.name.casefold())


def main() -> None:
    manifest = {}

    for folder in sorted(path for path in IMAGE_ROOT.iterdir() if path.is_dir()):
        selected = {}

        for image_path in folder.iterdir():
            if not image_path.is_file() or image_path.suffix.lower() not in IMAGE_EXTENSIONS:
                continue

            key = image_group_key(image_path)
            current = selected.get(key)

            if current is None or image_priority(image_path) < image_priority(current):
                selected[key] = image_path

        if selected:
            key = folder.as_posix().rstrip("/") + "/"
            manifest[key] = [
                image_path.as_posix()
                for image_path in sorted(selected.values(), key=image_sort_key)
            ]

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    image_count = sum(len(images) for images in manifest.values())
    print(f"Generated {OUTPUT}: {len(manifest)} folders, {image_count} images.")


if __name__ == "__main__":
    main()
