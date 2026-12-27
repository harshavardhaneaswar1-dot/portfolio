"""Build public certificate assets from the user's source folder.

The source directory is treated as read-only. Only allowlisted certificate
files are copied/rendered into public/credentials.

Usage:
    python scripts/prepare_assets.py --source "D:\\certificates"
"""

from __future__ import annotations

import argparse
import shutil
from pathlib import Path

import pymupdf
from PIL import Image, ImageChops


PDF_CERTS = {
    "tata-data-visualisation": "MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_695d2c840cde98901ce66035_1798209963959_completion_certificate.pdf",
    "deloitte-data-analytics": "io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_695d2c840cde98901ce66035_1783239993613_completion_certificate.pdf",
    "simplilearn-power-bi": "7469131_Power_BI_for_Beginners_10512937.pdf",
    "simplilearn-free-data-analyst": "7469131_Free_Data_Analyst_Course_10535657.pdf",
    "ibm-prompt-engineering": "IBMSkillsNetwork AI0117EN Certificate _ Cognitive Class.pdf",
    "reliance-python-programming": "certificate_91118d47-0cc8-4fb2-b290-af902fb4b2f3.pdf",
    "mindluster-html-image-links": "Mindluster_Certificate.pdf",
    "aws-foundations-prompt-engineering": "49784580-0c5c-4ee7-9502-4aed81f0383e.pdf",
}

IMAGE_CERTS = {
    "kaggle-pandas": (
        "GORAM HARSHA VARDHAN NAIK - Pandas (link- httpswww.kaggle.comlearncertificationgharshavardhannaikpandas).png",
        ".png",
    ),
}

# The WhatsApp screenshot contains three stacked certificates. This crop keeps
# only Harsha's Elevate Labs completion certificate (not the award badge above
# and not the other student's certificate below).
ELEVATE_SOURCE = "WhatsApp Image 2026-12-16 at 10.08.32 PM.jpeg"
ELEVATE_CROP = (18, 306, 702, 1268)  # left, top, right, bottom


def trim_white_margins(image: Image.Image, padding: int = 28) -> Image.Image:
    """Remove large flat white margins from PDF page renders (originals stay intact)."""
    difference = ImageChops.difference(image, Image.new("RGB", image.size, (255, 255, 255)))
    mask = difference.convert("L").point(lambda value: 255 if value > 22 else 0)
    bbox = mask.getbbox()
    if not bbox:
        return image
    left, top, right, bottom = bbox
    cropped_area = (right - left) * (bottom - top)
    if cropped_area > image.width * image.height * 0.92:
        return image
    box = (
        max(0, left - padding),
        max(0, top - padding),
        min(image.width, right + padding),
        min(image.height, bottom + padding),
    )
    return image.crop(box)


def save_webp(image: Image.Image, target: Path, max_width: int, quality: int) -> None:
    if image.width > max_width:
        height = round(image.height * (max_width / image.width))
        image = image.resize((max_width, height), Image.Resampling.LANCZOS)
    target.parent.mkdir(parents=True, exist_ok=True)
    image.save(target, "WEBP", quality=quality, method=6)
    print(f"  preview {target.name}: {image.width}x{image.height}, {target.stat().st_size // 1024} KB")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", default=r"D:\certificates")
    parser.add_argument("--out", default="public/credentials")
    args = parser.parse_args()

    source = Path(args.source)
    out = Path(args.out)
    previews = out / "previews"
    files = out / "files"

    if not source.is_dir():
        raise SystemExit(f"Source folder not found: {source}")

    previews.mkdir(parents=True, exist_ok=True)
    files.mkdir(parents=True, exist_ok=True)

    print("PDF certificates")
    for slug, filename in PDF_CERTS.items():
        src = source / filename
        if not src.exists():
            raise FileNotFoundError(src)
        doc = pymupdf.open(src)
        page = doc[0]
        pix = page.get_pixmap(dpi=160, alpha=False)
        image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        image = trim_white_margins(image)
        save_webp(image, previews / f"{slug}.webp", max_width=1400, quality=82)
        dest = files / f"{slug}.pdf"
        shutil.copy2(src, dest)
        print(f"  original {dest.name}: {dest.stat().st_size // 1024} KB")

    print("Image certificates")
    for slug, (filename, ext) in IMAGE_CERTS.items():
        src = source / filename
        if not src.exists():
            raise FileNotFoundError(src)
        image = Image.open(src).convert("RGB")
        save_webp(image, previews / f"{slug}.webp", max_width=1600, quality=84)
        dest = files / f"{slug}{ext}"
        shutil.copy2(src, dest)
        print(f"  original {dest.name}: {dest.stat().st_size // 1024} KB")

    print("Elevate Labs crop")
    src = source / ELEVATE_SOURCE
    if not src.exists():
        raise FileNotFoundError(src)
    image = Image.open(src).convert("RGB").crop(ELEVATE_CROP)
    save_webp(image, previews / "elevate-labs-internship.webp", max_width=1100, quality=88)
    dest = files / "elevate-labs-internship.jpg"
    image.save(dest, "JPEG", quality=93, subsampling=0)
    print(f"  original {dest.name}: {image.width}x{image.height}, {dest.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
