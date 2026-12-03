#!/usr/bin/env python3
"""Generate the static gallery manifest used by the website.

Run from the repository root:
    python tools/generate_gallery_manifest.py
"""

import json
import re
from pathlib import Path

IMAGE_ROOT = Path("assets/images")
OUTPUT = Path("assets/data/gallery-manifest.json")
IMAGE_PATTERN = re.compile(r"^(\d+)\.(jpe?g|heic)$", re.IGNORECASE)


def main() -> None:
    manifest = {}

    for folder in sorted(path for path in IMAGE_ROOT.iterdir() if path.is_dir()):
        selected = {}

        for image_path in folder.iterdir():
            if not image_path.is_file():
                continue

            match = IMAGE_PATTERN.match(image_path.name)
            if not match:
                continue

            number = int(match.group(1))
            extension = match.group(2).lower()
            current = selected.get(number)

            # Prefer JPEG when both JPEG and HEIC versions exist.
            if current is None or (
                extension in {"jpg", "jpeg"} and current.suffix.lower() == ".heic"
            ):
                selected[number] = image_path

        if selected:
            key = folder.as_posix().rstrip("/") + "/"
            manifest[key] = [
                selected[number].as_posix()
                for number in sorted(selected)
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
