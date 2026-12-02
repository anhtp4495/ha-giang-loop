
from pathlib import Path
from PIL import Image
import argparse

SUPPORTED_FORMATS = {
    ".png", ".jpeg", ".jpg", ".webp",
    ".bmp", ".tiff", ".tif", ".gif"
}


def convert_image(source: Path):
    output = source.with_suffix(".jpg")

    # Không ghi đè file đã tồn tại
    if output.exists() and output != source:
        print(f"[SKIP] Output already exists: {output}")
        return

    try:
        with Image.open(source) as image:
            # Lấy frame đầu tiên nếu là ảnh GIF
            if getattr(image, "is_animated", False):
                image.seek(0)

            # Chuyển sang RGBA để xử lý transparency
            image = image.convert("RGBA")

            # Ghép nền trắng
            background = Image.new("RGB", image.size, (255, 255, 255))
            background.paste(image, mask=image.getchannel("A"))

            background.save(
                output,
                format="JPEG",
                quality=95,
                optimize=True
            )

        print(f"[OK] {source} -> {output}")

    except Exception as error:
        print(f"[ERROR] {source}: {error}")


def main():
    parser = argparse.ArgumentParser(
        description="Convert all images in a folder to JPG"
    )
    parser.add_argument(
        "folder",
        nargs="?",
        default=".",
        help="Folder to scan (default: current directory)"
    )

    args = parser.parse_args()
    root = Path(args.folder)

    if not root.is_dir():
        print(f"Folder not found: {root}")
        return

    files = [
        path for path in root.rglob("*")
        if path.is_file()
        and path.suffix.lower() in SUPPORTED_FORMATS
    ]

    print(f"Found {len(files)} image(s)")

    for source in files:
        convert_image(source)

    print("Conversion completed!")


if __name__ == "__main__":
    main()
