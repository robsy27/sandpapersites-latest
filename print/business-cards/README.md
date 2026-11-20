# Business cards

Print-ready artwork for the Sandpaper Sites card, built to MOO's spec.
`card.html` is the source; everything else is generated from it.

```bash
./render.sh
```

That rebuilds all three PDFs and the preview PNGs, and fails loudly if a
font comes out unembedded.

## Files

| File | What it's for |
|---|---|
| `sandpaper-sites-card.pdf` | Both sides, page 1 front, page 2 back. For any printer that wants one file. |
| `card-front.pdf` / `card-back.pdf` | One side each. **These are the two to upload to MOO**, which takes a file per side. |
| `preview-*.png` | 300dpi and 600dpi renders, for checking on screen. Not for print. |

## Specification

| | |
|---|---|
| Page | 87.88 × 58.93 mm — 1038 × 696 px at 300dpi, MOO's stated artwork size |
| Trim | 84 × 55 mm, MOO's card size, after 2 mm of bleed is cut off |
| Safe area | 76 × 47 mm; all type sits inside it, tightest margin 4.4 mm from the cut |
| Fonts | Space Grotesk 600/700, Inter 400/500/600 — embedded as subsets |
| Images | one, the headshot, at 1189 dpi where it lands |
| Logo and QR | vector |
| Transparency | none; every translucent colour is flattened to its solid composite |
| Colour | RGB |

Colour is RGB rather than CMYK on purpose. MOO accept both and convert on
receipt with a better profile than one guessed at here. The teal
(`#2dd4bf`) is the one colour that will visibly settle down in CMYK —
expect it a shade duller than the screen preview. The navy and the cream
will come through as they look.

## Stock

MOO have no matte card at 400gsm or above. The closest are:

- **Luxe, 600gsm** — uncoated, and the only one over 400gsm. Uncoated is
  the right finish here anyway: the back has a "Your demo:" line to write
  on, and biro skids off coated stock.
- **Super, 380gsm** — soft-touch or high gloss, no matte option.
- **Original, 350gsm** — the only matte stock, but under 400gsm.

Luxe is the pick unless the price is wrong, in which case Original in
matte is the fallback and the write-on line still works, just less well.

## The QR code

Encodes `HTTPS://SANDPAPERSITES.CO.UK`. Uppercase on purpose — a QR packs
uppercase URLs in alphanumeric mode rather than byte mode, which drops
the symbol from 29 modules to 25, and at a fixed panel size that makes
every module 16% bigger. The scheme and host of a URL are
case-insensitive, so it opens exactly the same page.

It prints at 12.70 mm across 25 modules — 0.51 mm a module, against the
~0.4 mm where phone cameras start to miss. Verified by decoding it back
out of the rendered PDF rather than out of the source SVG: it survives
down to 2 px a module, about 2.5 modules of blur, and rotation to 45°.

To change the URL, re-run the generator with `border=0` and error level
M, and check it still comes out at version 2.

## Fonts

`assets/fonts/` holds both the Google variable fonts and five static
instances cut from them with fontTools. The card uses the static ones.

This is not fussiness. Chrome's PDF backend will not embed a variable
font instance — it writes the font descriptor and leaves the program
out, producing a PDF that looks right on screen and substitutes
something else on the printer's RIP. Pinning each weight to a static
file is what makes them embeddable. The variable originals are kept
because they are what the static files were cut from.

Both families are SIL Open Font Licence 1.1, which permits embedding in
a document for print.

## Two things that bite when editing this

**Chrome rounds the page.** It snaps a printed page to whole 1/300-inch
units, in either direction — 91 mm came back as 91.02, 88 mm as 87.88.
When it rounds up, the artwork ends up narrower than the page and a white
hairline appears along the cut. `.card` carries an offset shadow of its
own colour, 2 mm down and right, to cover it. Don't remove it, and don't
replace it with a spread shadow in all four directions: the back card's
upward spread lands on the bottom of the front card's page.

**`--allow-file-access-from-files`** is what lets the page load the `.ttf`
files next to it. Without it Chrome blocks them as cross-origin and
silently falls back to a system font.
