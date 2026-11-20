# Marketing video

The 45-second Sandpaper Sites video, as code. Change a price, re-render —
there is no timeline file to go back and edit by hand.

```bash
npm install          # once
npm run studio       # preview and scrub in the browser
npm run render:wide  # out/sandpaper-sites-wide.mp4   1920x1080
npm run render:tall  # out/sandpaper-sites-tall.mp4   1080x1920
```

Both cuts come from the same source. Every scene lays itself out from the
frame's own dimensions, so there is no second edit to keep in step.

## Running order

| From | Length | Scene |
|---|---|---|
| 0:00.0 | 2 bars | The mark draws itself |
| 0:04.2 | 3 bars | The problem — three positions |
| 0:10.4 | 2 bars | Build |
| 0:14.6 | 2 bars | Host (mirrored to the right) |
| 0:18.8 | 2 bars | Edit |
| 0:23.0 | 3 bars | Dan's Cafe — laptop and phone, on cream |
| 0:29.3 | 2 bars | Why Sandpaper Sites — on the accent teal |
| 0:33.4 | 2 bars | From £495, counting up |
| 0:37.6 | — | The ask, with a WhatsApp QR |

Every boundary above is a bar line. Scenes cross-dissolve over a quarter
of a second and drift up slightly as they arrive, so the change has a
direction; a longer dissolve smears the cut across the bar and loses the
timing. Each scene also pushes in by 4% across its length — not something
anyone notices, but its absence is what made the first pass read as a
slideshow.

## Where the content comes from

Prices, the service lines and the review quote are the same copy as the
website and the proposal deck. If a price changes, change it in
`src/parts.tsx` and re-render both cuts.

**`public/danscafe-scroll.jpg`** is a real capture of danscafe.co.uk at
phone width — 860 x 12,000px, the live site rather than a mock-up. The
proof scene pans down it. To refresh it:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars \
  --window-size=430,6000 --force-device-scale-factor=2 \
  --virtual-time-budget=30000 \
  --screenshot=public/danscafe-raw.png https://danscafe.co.uk/
```

Then convert to JPEG — a 12,000px PNG is about ten times the size for no
visible gain.

## Fonts

`public/fonts/` holds static Space Grotesk and Inter, the same instances
the business card uses. They are loaded through `delayRender` in
`src/theme.ts`, which holds the first frame until the faces have actually
loaded — otherwise a render can produce a few opening frames in Helvetica
and the rest correct, which you only notice after the encode.

## Music

`public/music-spring-thaw.mp3` — **"Spring Thaw" by Asher Fulero**, from
the YouTube Audio Library. Standard licence, no attribution needed.

**It is not the start of the track.** Spring Thaw opens 22 dB down and
builds, so this file is a 46-second window cut from **1:48.315**, where
it has settled, loudness-normalised to −16 LUFS. The odd trim point is
deliberate: the first beat of that window sits 0.315s in, and trimming
there puts beat one on frame zero.

Three tracks were rejected before this one, and the measurements explain
each: "Level" at 1118 Hz spectral centroid and +3.9 dB of climb (dark and
rising — what "dramatic" sounds like); "Forever and Ever" at 3338 Hz with
5.7 onsets a second and an 11.9 dB crest factor (bright, busy, squashed);
"Fun Vibe" at a 0.22 bass ratio. What was actually wanted was *light*,
which is bass weight, event rate and crest factor — not brightness.

Spring Thaw measures a 0.09 bass ratio, 4.0 events a second and a 19.2 dB
crest — open and uncluttered rather than compressed. Its window is flat
to within about 2 dB across the 45 seconds that get used.

It runs at **114.84 BPM**, so a bar is 2.0899s, and every scene boundary
in `src/Main.tsx` is a whole number of bars from the top.

**Changing the track means redoing all of it:** find the usable window,
normalise it, measure the tempo, find the beat phase, re-trim, then move
the whole grid. The scripts that did this are not kept — they were
one-offs — but the method is: measure, do not guess.

## Sound design

`public/sfx-whoosh.wav` and `public/sfx-tick.wav` are synthesised, not
licensed — filtered noise with a rising cutoff, and a short decaying
two-tone click. A whoosh sits under every scene change and a tick where
each headline lands, both well under the music.

## The call to action

`public/wa-qr.png` encodes `https://wa.me/447706261786`, which opens a
direct WhatsApp chat with Tom. It is verified by decoding it back out of
the finished MP4, in both cuts, rather than out of the source PNG.

Note this is a **wa.me link, not a WhatsApp Channel**. A Channel is
broadcast-only and cannot be messaged back; wa.me is the link that lets
someone actually send a message. Swap the URL in the generator if a
Channel is wanted instead, and accept that it becomes a follow button
rather than a contact one.

## Still to add

- **Whitchurch footage**, when it exists — most useful in the opening
  four seconds, behind the mark.

There is deliberately no voiceover: the on-screen text carries the whole
thing, which is also what lets it play muted, as it will on the website
and on social.
