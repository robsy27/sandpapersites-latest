#!/usr/bin/env python3
"""
Turns the raw Whitchurch photographs in incoming/whitchurch/ into the
cropped, cleaned images the site uses in public/images/whitchurch/.

    python3 scripts/whitchurch-images.py

Why a script and not a one-off edit:

  * Every crop is stored as fractions of the frame, not pixels. When the
    full-resolution originals replace the 1500px copies in incoming/, run
    this again and every image comes out sharper with no other change.

  * It strips all metadata. A phone photograph carries the GPS position it
    was taken at, and several of these were taken on lanes near a home.
    Nothing leaves this script with EXIF in it.

  * It blurs vehicle registration plates. A plate is personal data, and
    it is better handled once, here, than remembered per image.

Sources are numbered 1-14 in the order they were sent. See
docs/photography.md for what each one is and why it is, or is not, used.
"""

from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "incoming" / "whitchurch"
OUT = ROOT / "public" / "images" / "whitchurch"

# name: (source number, (x0, y0, x1, y1) as fractions, [blur boxes as fractions of the SOURCE])
#
# Bands are the wide strips behind headings, so they are cut very wide and
# short. Mosaic tiles are 4:3 landscape or 2:3 portrait.
RECIPES = {
    # Home page band, replacing the AI "high street at dusk". The church
    # tower and the roofline, cut above the vans so no plate is in frame.
    "high-street-tower-band": (8, (0.00, 0.385, 1.00, 0.548), []),

    # Services band: a street-level view from the pavement, which is where
    # the page says people meet you on a phone.
    "pavement-band": (3, (0.00, 0.445, 1.00, 0.610), []),

    # About band: the town clock and the shopfront behind it.
    "clock-band": (7, (0.00, 0.355, 1.00, 0.515), []),

    # Whitchurch page header backdrop: the clock, wide.
    "clock-header": (2, (0.00, 0.030, 1.00, 0.430), []),

    # Whitchurch page, countryside band: frost and wrapped bales at
    # sunrise. This one carries the whole point (working farmland), where
    # the hedge-and-sky crops tried first were mostly empty sky.
    "farmland-band": (11, (0.00, 0.400, 1.00, 0.580), []),

    # Mosaic tiles for the Whitchurch page.
    "clock-portrait": (2, (0.05, 0.00, 0.95, 1.00), []),
    # Timber-framed frontage. Cut above the parked cars, which are where the
    # plates are, and in from the left edge, where a road-closure notice is.
    "tudor-frontage": (6, (0.07, 0.075, 1.00, 0.600), []),
    # Three parked vehicles are in frame and their plates are legible at
    # this size, so each is blurred. Boxes are fractions of the whole
    # source frame, not of this crop.
    "church-street": (8, (0.00, 0.200, 1.00, 0.7625),
                      [(0.733, 0.611, 0.775, 0.627),   # red van
                       (0.624, 0.589, 0.653, 0.600),   # dark car
                       (0.516, 0.583, 0.542, 0.595)]), # grey van, far left

    # About page: where the work is done.
    "park-path": (10, (0.00, 0.00, 1.00, 1.00), []),
    "farm-gate": (13, (0.09, 0.04, 0.91, 0.96), []),
    "oak-field": (14, (0.00, 0.08, 1.00, 0.6427), []),
}


def blur(img: Image.Image, boxes) -> Image.Image:
    w, h = img.size
    for x0, y0, x1, y1 in boxes:
        box = (int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h))
        patch = img.crop(box).filter(ImageFilter.GaussianBlur(radius=14))
        img.paste(patch, box)
    return img


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (n, (x0, y0, x1, y1), blurs) in RECIPES.items():
        src = SRC / f"{n}.jpg"
        if not src.exists():
            raise SystemExit(f"missing source {src}")
        img = Image.open(src).convert("RGB")
        img = blur(img, blurs)
        w, h = img.size
        img = img.crop((round(x0 * w), round(y0 * h), round(x1 * w), round(y1 * h)))
        dest = OUT / f"{name}.jpg"
        # Saving a fresh Image drops EXIF and every other metadata block.
        img.save(dest, "JPEG", quality=84, optimize=True, progressive=True)
        print(f"  {dest.name:<28} {img.width:>4} x {img.height:<4}  {dest.stat().st_size/1024:6.0f} KB   from #{n}")


if __name__ == "__main__":
    main()
