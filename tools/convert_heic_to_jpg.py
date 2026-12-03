#!/usr/bin/env python3
"""Convert uploaded HEIC images to JPEG while keeping the originals.

Run from the repository root:
    python tools/convert_heic_to_jpg.py
"""

from pathlib import Path

from PIL import Image, ImageOps
from pillow_heif import register_heif_opener

IMAGE_ROOT = Path("assets/images")
JPEG_QUALITY = 92


def has_existing_jpeg(heic_path: Path) -> bool:
    """Return True if a JPEG with the same stem already exists."""
    return any(
        candidate.is_file() and candidate.suffix.lower() in {".jpg", ".jpeg"}
        for candidate in heic_path.parent.glob(f"{heic_path.stem}.*")
    )


def main() -> None:
    register_heif_opener()

    converted = 0
    skipped = 0

    for heic_path in sorted(IMAGE_ROOT.rglob("*")):
        if not heic_path.is_file() or heic_path.suffix.lower() != ".heic":
            continue

        output_path = heic_path.with_suffix(".jpg")

        if has_existing_jpeg(heic_path):
            print(f"Skip (JPEG already exists): {heic_path}")
            skipped += 1
            continue

        with Image.open(heic_path) as image:
            image = ImageOps.exif_transpose(image)
            if image.mode not in ("RGB", "L"):
                image = image.convert("RGB")
            image.save(
                output_path,
                format="JPEG",
                quality=JPEG_QUALITY,
                optimize=True,
                progressive=True,
            )

        print(f"Converted: {heic_path} -> {output_path}")
        converted += 1

    print(f"Finished: {converted} converted, {skipped} skipped.")


if __name__ == "__main__":
    main()
