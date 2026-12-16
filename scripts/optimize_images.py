from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
IMAGE_DIR = ROOT / "public" / "images"

SUPPORTED_EXTENSIONS = {".png", ".jpg", ".jpeg"}

total_original = 0
total_optimized = 0
converted_count = 0


def optimize_image(path, max_size, quality=85):
    global total_original
    global total_optimized
    global converted_count

    output_path = path.with_suffix(".webp")

    try:
        original_size = path.stat().st_size

        with Image.open(path) as img:
            # Correct photograph orientation
            img = ImageOps.exif_transpose(img)

            # Preserve transparency
            if img.mode in ("RGBA", "LA") or "transparency" in img.info:
                img = img.convert("RGBA")
            else:
                img = img.convert("RGB")

            # Resize while maintaining aspect ratio
            img.thumbnail(
                (max_size, max_size),
                Image.Resampling.LANCZOS
            )

            # Save as WebP
            img.save(
                output_path,
                "WEBP",
                quality=quality,
                method=6
            )

        optimized_size = output_path.stat().st_size

        total_original += original_size
        total_optimized += optimized_size
        converted_count += 1

        reduction = (
            1 - optimized_size / original_size
        ) * 100

        print(
            f"{path.name}\n"
            f"  Original:  {original_size / 1024:.2f} KB\n"
            f"  Optimized: {optimized_size / 1024:.2f} KB\n"
            f"  Reduction: {reduction:.1f}%\n"
        )

    except Exception as error:
        print(f"Error processing {path.name}: {error}")


# 1. Homepage portrait

print("\n--- HOMEPAGE PORTRAIT ---\n")

portrait = IMAGE_DIR / "sejal.png"

if portrait.exists():
    optimize_image(portrait, max_size=1200, quality=90)


# 2. Project thumbnails

print("\n--- PROJECT THUMBNAILS ---\n")

projects_dir = IMAGE_DIR / "projects"

for path in sorted(projects_dir.iterdir()):
    if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS:
        optimize_image(path, max_size=1600, quality=90)


# 3. Snapshots gallery

print("\n--- SNAPSHOTS GALLERY ---\n")

snapshots_dir = IMAGE_DIR / "snapshots"

for path in sorted(snapshots_dir.iterdir()):
    if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS:
        optimize_image(path, max_size=1600, quality=85)


# Final summary

print("\n" + "=" * 50)
print("IMAGE OPTIMIZATION COMPLETE")
print("=" * 50)

print(f"Images converted: {converted_count}")
print(f"Original size: {total_original / (1024 ** 2):.2f} MB")
print(f"Optimized size: {total_optimized / (1024 ** 2):.2f} MB")

if total_original > 0:
    reduction = (
        1 - total_optimized / total_original
    ) * 100

    print(f"Total reduction: {reduction:.2f}%")

print("\nOriginal images have NOT been deleted.")