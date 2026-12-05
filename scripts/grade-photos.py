#!/usr/bin/env python3
"""
Grades the Whitchurch photographs into the site's own colour: deep navy
shadows rising to a warm off-white, with a little of the original colour
left in so brick still reads as brick.

    python3 scripts/grade-photos.py

Why grade at all: the photographs were taken at midday under a bright blue
sky, and the redesign is dark and cinematic. Darkening them as they are
gives muddy, dim daylight. Mapping brightness onto the brand's own navy
and off-white instead turns a mixed set of phone pictures into one
consistent series, and the blue sky lands on the navy naturally.

Sources: crops already made by whitchurch-images.py (plates blurred, metadata
stripped) where those exist, otherwise the raw files in incoming/whitchurch/,
cut here. Either way nothing leaves this script with metadata in it. When
the full-resolution originals replace the 1500px copies, run
whitchurch-images.py and then this, and everything comes out sharper.
"""

from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "incoming" / "whitchurch"
CUT = ROOT / "public" / "images" / "whitchurch"
OUT = ROOT / "public" / "images" / "graded"

# Brightness → colour. The ends are the brand's navy-950 and the off-white
# used for display type in the redesign.
STOPS = [
    (0.00, (5, 11, 22)),
    (0.35, (16, 32, 56)),
    (0.62, (88, 104, 122)),
    (0.85, (196, 190, 178)),
    (1.00, (240, 234, 222)),
]

# name: (source, crop as fractions (x0, y0, x1, y1) or None, colour kept 0-1)
#   source "raw:N" is incoming/whitchurch/N.jpg; anything else is a file in
#   public/images/whitchurch/ that is already cut and cleaned.
RECIPES = {
    # The town clock in the square, symmetric and central. Hero panel.
    "hero-clock": ("raw:7", (0.00, 0.06, 1.00, 0.94), 0.30),
    # Menu panels, one per destination.
    "menu-home": ("raw:7", (0.10, 0.10, 0.95, 0.80), 0.30),
    "menu-services": ("church-street.jpg", None, 0.28),
    "menu-about": ("raw:2", (0.00, 0.00, 1.00, 0.85), 0.30),
    "menu-contact": ("raw:13", (0.00, 0.20, 1.00, 1.00), 0.38),
    "menu-work": ("tudor-frontage.jpg", None, 0.30),
    # Wide closing scene: the oak and the field at sunrise.
    "cta-oak": ("raw:14", (0.00, 0.30, 1.00, 0.86), 0.40),
    # The About page header: the park path under autumn trees.
    "about-park": ("park-path.jpg", None, 0.34),
    # Gallery tiles and bands on the About and Whitchurch pages. A touch
    # more of the real colour is kept, since they are shown larger and
    # side by side, but they sit in the same navy as everything else.
    "farm-gate": ("farm-gate.jpg", None, 0.42),
    "park-path": ("park-path.jpg", None, 0.42),
    "oak-field": ("oak-field.jpg", None, 0.42),
    "clock-portrait": ("clock-portrait.jpg", None, 0.4),
    "tudor-frontage": ("tudor-frontage.jpg", None, 0.4),
    "church-street": ("church-street.jpg", None, 0.4),
    "clock-band": ("clock-band.jpg", None, 0.4),
    "farmland-band": ("farmland-band.jpg", None, 0.45),
    # The high-street section on the home page.
    "high-street": ("tudor-frontage.jpg", None, 0.32),
}


def gradient(lum: np.ndarray) -> np.ndarray:
    xs = np.array([s[0] for s in STOPS])
    out = np.empty(lum.shape + (3,), dtype=np.float32)
    for c in range(3):
        ys = np.array([s[1][c] for s in STOPS], dtype=np.float32) / 255.0
        out[..., c] = np.interp(lum, xs, ys)
    return out


def grade(img: Image.Image, keep: float) -> Image.Image:
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255.0
    lum = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]

    # Pull exposure down and add a gentle S-curve before mapping, so the
    # midday glare settles into the middle of the ramp instead of the top.
    lum = np.clip(lum * 0.88, 0, 1)
    lum = lum * lum * (3 - 2 * lum) * 0.65 + lum * 0.35

    duo = gradient(lum)

    # A little of the real colour, desaturated, so the image is not a flat
    # two-tone print.
    grey = lum[..., None]
    desat = grey + (a - grey) * 0.55
    out = duo * (1 - keep) + desat * keep * 0.9

    # Vignette: darker towards the corners, as a lens would.
    h, w = lum.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    r = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2)
    out *= np.clip(1.0 - 0.32 * np.clip(r - 0.35, 0, None) ** 1.6, 0, 1)[..., None]

    return Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8))


def load(source: str, crop):
    if source.startswith("raw:"):
        img = Image.open(RAW / f"{source[4:]}.jpg")
    else:
        img = Image.open(CUT / source)
    img = img.convert("RGB")
    if crop:
        w, h = img.size
        x0, y0, x1, y1 = crop
        img = img.crop((round(x0 * w), round(y0 * h), round(x1 * w), round(y1 * h)))
    return img


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (source, crop, keep) in RECIPES.items():
        img = grade(load(source, crop), keep)
        path = OUT / f"{name}.jpg"
        # A fresh Image carries no EXIF, so nothing personal is written.
        img.save(path, "JPEG", quality=86, optimize=True, progressive=True)
        print(f"{name:16} {img.size[0]}x{img.size[1]}  {path.stat().st_size // 1024}KB")


if __name__ == "__main__":
    main()
