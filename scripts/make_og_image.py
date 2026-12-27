"""Generate the 1200x630 social preview image (public/og-image.png).

Uses the same three base colours and the prism motif as the site. Fonts are
downloaded from the Google Fonts repository into a cache directory on first
run (build-time tool only; the site itself self-hosts fonts via next/font).

Usage:
    python scripts/make_og_image.py --out public/og-image.png
"""

from __future__ import annotations

import argparse
import math
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

INK = (11, 19, 32)
INK_SOFT = (17, 28, 46)
PAPER = (247, 244, 237)
PAPER_DEEP = (237, 231, 218)
AMBER = (194, 122, 44)
AMBER_SOFT = (230, 174, 112)
AMBER_DEEP = (138, 74, 16)

FONT_URLS = {
    "InstrumentSerif-Regular.ttf": "https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf",
    "InstrumentSerif-Italic.ttf": "https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Italic.ttf",
    "Manrope-Variable.ttf": "https://github.com/google/fonts/raw/main/ofl/manrope/Manrope%5Bwght%5D.ttf",
}

S = 2  # supersampling factor
W, H = 1200, 630
SW, SH = W * S, H * S


def ensure_fonts(font_dir: Path) -> None:
    font_dir.mkdir(parents=True, exist_ok=True)
    for name, url in FONT_URLS.items():
        target = font_dir / name
        if not target.exists():
            print(f"Downloading {name} ...")
            urllib.request.urlretrieve(url, target)


def manrope(font_dir: Path, size: float, weight: int = 600) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(str(font_dir / "Manrope-Variable.ttf"), int(round(size * S)))
    try:
        axes = font.get_variation_axes()
        values = []
        for axis in axes:
            tag = axis.get("name", b"")
            if isinstance(tag, bytes):
                tag = tag.decode("utf-8", "ignore")
            if tag.lower() in ("weight", "wght"):
                values.append(weight)
            else:
                values.append(axis.get("default", 400))
        font.set_variation_by_axes(values)
    except Exception:
        pass
    return font


def serif(font_dir: Path, size: float, italic: bool = False) -> ImageFont.FreeTypeFont:
    name = "InstrumentSerif-Italic.ttf" if italic else "InstrumentSerif-Regular.ttf"
    return ImageFont.truetype(str(font_dir / name), int(round(size * S)))


def tracked(draw: ImageDraw.ImageDraw, xy, text: str, font, fill, tracking: float = 0.0):
    x, y = xy
    for char in text:
        draw.text((x, y), char, font=font, fill=fill)
        x += draw.textlength(char, font=font) + tracking * S


def radial_glow(base: np.ndarray, cx: float, cy: float, sigma: float, color, strength: float):
    yy, xx = np.mgrid[0:SH, 0:SW].astype(np.float32)
    dist2 = (xx - cx * S) ** 2 + (yy - cy * S) ** 2
    weight = np.exp(-dist2 / (2 * (sigma * S) ** 2)) * strength
    col = np.array(color, dtype=np.float32)
    return base * (1 - weight[..., None]) + col * weight[..., None]


def rotation_matrix(rx: float, ry: float, rz: float) -> np.ndarray:
    cx, sx = math.cos(rx), math.sin(rx)
    cy, sy = math.cos(ry), math.sin(ry)
    cz, sz = math.cos(rz), math.sin(rz)
    mx = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
    my = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]])
    mz = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    return mz @ my @ mx


def icosahedron():
    phi = (1 + math.sqrt(5)) / 2
    raw = []
    for a in (-1, 1):
        for b in (-phi, phi):
            raw += [(0, a, b), (a, b, 0), (b, 0, a)]
    verts = np.array(raw, dtype=np.float64)
    verts /= np.linalg.norm(verts[0])
    faces = []
    n = len(verts)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                a, b, c = verts[i], verts[j], verts[k]
                normal = np.cross(b - a, c - a)
                norm = np.linalg.norm(normal)
                if norm < 1e-9:
                    continue
                normal /= norm
                if np.dot(normal, a) < 0:
                    normal = -normal
                d = np.dot(normal, a)
                others = [np.dot(normal, v) for idx, v in enumerate(verts) if idx not in (i, j, k)]
                if max(others) <= d + 1e-6:
                    faces.append((i, j, k))
    return verts, faces


def project(points: np.ndarray, cx: float, cy: float, scale: float) -> np.ndarray:
    f = 5.0
    out = []
    for x, y, z in points:
        p = f / (f - z)
        out.append((S * (cx + x * p * scale), S * (cy - y * p * scale)))
    return np.array(out)


def shade_face(normal: np.ndarray, light: np.ndarray) -> tuple[int, int, int]:
    intensity = float(np.clip(np.dot(normal, light), -1, 1))
    t = 0.5 + 0.5 * intensity
    # Deep ember -> amber -> amber-soft
    if t < 0.5:
        u = t / 0.5
        col = tuple(int(AMBER_DEEP[i] + (AMBER[i] - AMBER_DEEP[i]) * u) for i in range(3))
    else:
        u = (t - 0.5) / 0.5
        col = tuple(int(AMBER[i] + (AMBER_SOFT[i] - AMBER[i]) * u) for i in range(3))
    # warm ambient lift
    return tuple(min(255, int(c * 1.02 + 8)) for c in col)


def draw_prism(draw: ImageDraw.ImageDraw, cx: float, cy: float, radius: float):
    verts, faces = icosahedron()
    rot = rotation_matrix(0.46, 0.62, 0.16)
    light = np.array([0.45, 0.62, 0.64])
    light /= np.linalg.norm(light)

    # Outer wireframe shell, rotated differently
    shell_rot = rotation_matrix(0.32, -0.35, -0.12)
    shell = verts @ shell_rot.T * (radius * 1.58)
    shell_pts = project(shell, cx, cy, 1.0)
    edge_set = set()
    for a, b, c in faces:
        for u, v in ((a, b), (b, c), (c, a)):
            edge_set.add((min(u, v), max(u, v)))
    overlay = Image.new("RGBA", (SW, SH), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    for u, v in edge_set:
        od.line([tuple(shell_pts[u]), tuple(shell_pts[v])], fill=(*AMBER_SOFT, 46), width=int(1.3 * S))

    # Rings behind the core
    for ring_r, squash, angle_deg, color, alpha, width in (
        (radius * 1.86, 0.26, -24, AMBER, 185, 2.6),
        (radius * 2.16, 0.22, 36, PAPER, 52, 1.8),
        (radius * 1.66, 0.30, 8, AMBER_SOFT, 74, 1.6),
    ):
        pts = []
        ang = math.radians(angle_deg)
        for step in range(241):
            t = 2 * math.pi * step / 240
            ex, ey = ring_r * math.cos(t), ring_r * squash * math.sin(t)
            rx = ex * math.cos(ang) - ey * math.sin(ang)
            ry = ex * math.sin(ang) + ey * math.cos(ang)
            pts.append((S * (cx + rx), S * (cy + ry)))
        od.line(pts, fill=(*color, alpha), width=max(1, int(round(width * S))), joint="curve")

    # Core faces
    rotated = verts @ rot.T
    pts2d = project(rotated, cx, cy, radius)
    px = [cx + (p[0] / S - cx) * 1.0 for p in pts2d]  # keep logical for sorting
    order = []
    for a, b, c in faces:
        centroid = (rotated[a] + rotated[b] + rotated[c]) / 3
        normal = np.cross(rotated[b] - rotated[a], rotated[c] - rotated[a])
        norm = np.linalg.norm(normal)
        if norm < 1e-9:
            continue
        normal /= norm
        if np.dot(normal, centroid) < 0:
            normal = -normal
        order.append((centroid[2], (a, b, c), normal))
    order.sort(key=lambda item: item[0])

    for _, (a, b, c), normal in order:
        poly = [tuple(pts2d[a]), tuple(pts2d[b]), tuple(pts2d[c])]
        od.polygon(poly, fill=(*shade_face(normal, light), 255))
    for _, (a, b, c), _ in order:
        for u, v in ((a, b), (b, c), (c, a)):
            od.line([tuple(pts2d[u]), tuple(pts2d[v])], fill=(*PAPER, 86), width=int(1.15 * S))

    # Constellation dots
    rng = np.random.default_rng(20261227)
    for _ in range(58):
        theta = rng.uniform(0, 2 * math.pi)
        r = radius * rng.uniform(1.42, 2.28)
        x = cx + r * math.cos(theta)
        y = cy + r * 0.8 * math.sin(theta)
        size = rng.uniform(1.1, 3.2)
        is_amber = rng.random() < 0.35
        color = (*((AMBER_SOFT if is_amber else PAPER)), int(rng.uniform(70, 190)))
        od.ellipse([S * (x - size), S * (y - size), S * (x + size), S * (y + size)], fill=color)

    # Spark highlights
    for x, y, r, col in ((cx + 0.42 * radius, cy - 1.62 * radius, 4.2, AMBER_SOFT), (cx - 1.72 * radius, cy - 0.35 * radius, 3.0, PAPER)):
        od.ellipse([S * (x - r), S * (y - r), S * (x + r), S * (y + r)], fill=(*col, 235))

    return overlay


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", default="public/og-image.png")
    parser.add_argument("--font-dir", default=r"C:\Users\harsha\AppData\Local\Temp\opencode\og_fonts")
    args = parser.parse_args()

    font_dir = Path(args.font_dir)
    ensure_fonts(font_dir)

    # Background + soft glows (numpy for smooth gradients)
    base = np.zeros((SH, SW, 3), dtype=np.float32)
    base[:, :] = np.array(INK, dtype=np.float32)
    base = radial_glow(base, 955, 300, 235, AMBER, 0.42)
    base = radial_glow(base, 955, 300, 120, AMBER_SOFT, 0.12)
    base = radial_glow(base, 60, -20, 230, AMBER, 0.14)
    img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), "RGB").convert("RGBA")

    # Subtle grid on the left / bottom
    grid = Image.new("RGBA", (SW, SH), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    for gx in range(0, W + 1, 72):
        gd.line([(gx * S, 0), (gx * S, SH)], fill=(*PAPER, 9), width=S)
    for gy in range(0, H + 1, 72):
        gd.line([(0, gy * S), (SW, gy * S)], fill=(*PAPER, 9), width=S)
    img = Image.alpha_composite(img, grid)

    # Prism artwork
    prism = draw_prism(ImageDraw.Draw(img), cx=955, cy=296, radius=124)
    img = Image.alpha_composite(img, prism)

    draw = ImageDraw.Draw(img)

    # Brand row
    lx = 76
    mark = [(S * (lx + 15), S * 56), (S * (lx + 31), S * 86), (S * (lx - 1), S * 86)]
    draw.line(mark + [mark[0]], fill=(*AMBER, 255), width=int(2.2 * S), joint="curve")
    draw.line([(S * (lx + 15), S * 56), (S * (lx + 15), S * 86)], fill=(*PAPER, 150), width=int(1.1 * S))
    tracked(draw, (S * (lx + 46), S * 60), "PORTFOLIO  ·  2026", manrope(font_dir, 16, 700), (*AMBER_SOFT, 255), tracking=3.4)

    # Headline
    draw.text((S * (lx - 4), S * 136), "Goram Harsha", font=serif(font_dir, 98), fill=(*PAPER, 255))
    draw.text((S * (lx - 4), S * 226), "Vardhan Naik", font=serif(font_dir, 98, italic=True), fill=(*AMBER_SOFT, 255))

    # Role line
    draw.rectangle([S * lx, S * 366, S * (lx + 52), S * 369], fill=(*AMBER, 255))
    draw.text((S * lx, S * 386), "Aspiring Data Analyst & Web Developer", font=manrope(font_dir, 27, 700), fill=(*PAPER, 255))

    # Stats
    stats = [
        ("50 days", "Data Analyst internship"),
        ("Best Performer", "Elevate Labs award"),
        ("10", "Certificates & trainings"),
    ]
    positions = [lx, lx + 190, lx + 466]
    top = 474
    for (value, label), x in zip(stats, positions):
        draw.line([(S * x, S * top), (S * x, S * (top + 64))], fill=(*AMBER, 210), width=int(2 * S))
        draw.text((S * (x + 14), S * (top - 10)), value, font=serif(font_dir, 37), fill=(*PAPER, 255))
        draw.text((S * (x + 14), S * (top + 36)), label, font=manrope(font_dir, 14.5, 600), fill=(*PAPER, 150))

    # Footer URL
    draw.text((S * lx, S * 582), "harshavardhaneaswar1-dot.github.io/portfolio", font=manrope(font_dir, 14, 600), fill=(*PAPER, 120))

    final = img.convert("RGB").resize((W, H), Image.Resampling.LANCZOS)
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    final.save(out, "PNG", optimize=True)
    print(f"Saved {out} — {final.width}x{final.height}, {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
