#!/usr/bin/env bash
# Re-renders sandpaper-sites-card.pdf and the preview PNGs from card.html.
#
# --allow-file-access-from-files is what lets the page load the .ttf files
# next to it; without it Chrome blocks them as cross-origin and silently
# falls back to a system font.
set -euo pipefail
cd "$(dirname "$0")"

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$CHROME" ] || { echo "Chrome not found at $CHROME"; exit 1; }

rm -f sandpaper-sites-card.pdf
"$CHROME" --headless=new --disable-gpu --no-sandbox \
  --allow-file-access-from-files \
  --no-pdf-header-footer \
  --virtual-time-budget=20000 \
  --print-to-pdf="$PWD/sandpaper-sites-card.pdf" \
  "file://$PWD/card.html" 2>/dev/null

python3 - <<'PY'
import fitz
doc = fitz.open("sandpaper-sites-card.pdf")
assert len(doc) == 2, f"expected 2 pages, got {len(doc)}"
for i, pg in enumerate(doc):
    embedded = all(f[1] not in ("n/a", "") for f in pg.get_fonts(full=True))
    assert embedded, f"page {i+1} has a font with no embedded program"
    side = "front" if i == 0 else "back"
    pg.get_pixmap(dpi=300, alpha=False).save(f"preview-{side}.png")
    pg.get_pixmap(dpi=600, alpha=False).save(f"preview-{side}-600dpi.png")
    # MOO's uploader takes one file per side, so split the pages out too
    one = fitz.open()
    one.insert_pdf(doc, from_page=i, to_page=i)
    one.save(f"card-{side}.pdf")
    one.close()
w, h = doc[0].rect.width/72*25.4, doc[0].rect.height/72*25.4
print(f"ok — 2 pages, {w:.2f} x {h:.2f} mm, all fonts embedded")
PY
