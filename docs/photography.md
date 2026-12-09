# Whitchurch photography

Real photographs of Whitchurch and the country around it, taken by Tom on
22 November 2026. They replaced the AI-generated imagery that the site was
using to argue that it is a real, local business.

The raw files live in `incoming/whitchurch/` and are **never committed** —
that folder is gitignored. What the site uses is generated from them into
`public/images/whitchurch/` by one script:

```bash
python3 scripts/whitchurch-images.py
```

## Before you replace the photographs

The 14 photographs currently in `incoming/whitchurch/` are the copies the
chat produced: **1500px on the long edge**, about 400KB each. They are fine
under the heavy scrim the site puts over its bands, and fine at tile size,
but they are a third of what the phone took.

To get sharper results with no other change, export the **unmodified
originals** from the Photos app (File, Export, Export Unmodified Original)
into `incoming/whitchurch/`, named `1.jpg` to `14.jpg` in the order below,
and re-run the script. Every crop is stored as fractions of the frame, so
it adapts to any resolution. The script also strips metadata, which matters
more on the originals: **phone photographs carry the GPS position they were
taken at**, and several of these were taken on lanes near a home.

## What each source is, and what happened to it

| # | Subject | Used as | Notes |
|---|---|---|---|
| 1 | Junction with the roundabout, a Tudor pub and a butcher's | not used | Two people walking at the right; a named business is the focal point. Left out rather than cropped round. |
| 2 | The town clock, beside a map board | Whitchurch header backdrop, and the tall mosaic tile | Christmas garland on the post: see seasonality below. |
| 3 | Street with a pharmacy, M&Co and Christmas lights | not used now | Was the Services band; replaced by a real phone screenshot (see below). `pavement-band.jpg` is still generated but unused. |
| 4 | Pharmacy sign, close up | not used | Shows a business's phone number and an alarm company's. |
| 5 | Costa and the church tower | not used | Near-duplicate of 8. |
| 6 | Timber-framed building with a gold-lettered shopfront | Home page framed photo, and a Whitchurch mosaic tile | Cut above the parked cars, where the plates are, and in from the left, where a road-closure notice is. |
| 7 | Clock in front of a blue shopfront | About band | Cut to the clock and the brick behind it. |
| 8 | Costa and the church tower, wider | A mosaic tile (was the Home band) | **Three plates blurred** in the mosaic crop. The home band is cut above the vans. |
| 9 | Park, with a pavilion | not used | Overlaps with 10. |
| 10 | Park path under autumn trees | About mosaic | |
| 11 | Frost and wrapped bales at sunrise | Whitchurch farmland band | Likely a still from video: 1130px wide. |
| 12 | Hedge, lane and frost at sunrise | not used | Mostly sky in a wide crop. |
| 13 | Gate in golden light, with a puddle | About mosaic | |
| 14 | Oak and field at sunrise | About mosaic | |

## Where it went

| Page | What changed |
|---|---|
| Home | "The businesses on your high street" is a split section: words left, the timber-framed Whitchurch building in a framed photo right. It was an AI image of a high street at dusk with a London bus in it, then briefly a stretched full-width band. |
| Services | "Most people will meet you on a phone" is a split section with a real screenshot of Dan's Cafe in a CSS phone frame (`public/images/work-dans-cafe-phone.jpg`, a true 390px-wide capture). It was an AI phone held up in the rain. |
| About | The band is the town clock, with its eyebrow changed to "Based in Whitchurch" and its text left-aligned so it clears the clock. A new "Where I work" section carries three photographs. It replaced an AI laptop looking out over a harbour. |
| Whitchurch | The header is the town clock, and the page **no longer plays the Shrewsbury clip** under a headline about being based in Whitchurch. A three-photograph mosaic sits under the opening section, and a farmland band before the list of places covered. |

## Decisions worth remembering

**Why the Home and Services pieces are not full-width bands.** A band 1900px
wide needs a source about 3800px across to look sharp on a high-density
screen. These photographs are 1500px, so a band stretched them and the
detail went soft and blocky. `FeatureSplit` shows a photograph at about
560px instead, where it has resolution to spare. The About and Whitchurch
bands are still full width and still share the limit; exporting the
unmodified originals (above) is what sharpens them.

**Image quality.** Next 16 only serves qualities listed in
`images.qualities` in `next.config.ts`, and the default is `[75]`. It is now
`[75, 90]`; `PhotoFrame`, `PhoneFrame`, `PhotoMosaic` and `ImageBand` ask for
90. Backdrops under a heavy scrim stay at 75.

**Phone screenshots.** Capture at a true phone width (390px, device scale 3)
using the Chrome DevTools Protocol. A plain headless `--window-size` below
about 500px slices the page and cuts words off. `PhoneFrame` has no notch
drawn over the top because it would cover the client's logo.

**Plates.** A registration plate is personal data, so it is blurred once, in
the script, rather than remembered per image. The crops used on the site
either exclude vehicles or blur them. If a new photograph goes in, check it
at 100% for plates.

**People.** Where anyone is in frame they are small, distant and facing
away. Do not use a photograph where someone is identifiable without asking
them.

**Seasonality.** Several of the strongest photographs have Christmas
decoration in them: the garland on the clock post (2), the lights and
garlands in 3, and snowflakes on the windows in 6. By January the clock
tile will read as out of season. Reshoot it then, or swap it for a
photograph where the garland is small (7 has one).

**Brands in shot.** Costa and Cancer Research UK are in frame in the church
street and clock tiles. They are incidental street scenes, not endorsements,
and are not the subject of any image — but they are the first thing to crop
out if anyone objects.

**Still photographs below the full tier.** `VideoBackdrop` deliberately
shows nothing on mobile data or with reduced motion, because a clip is a
2MB download to decorate a phone screen. `ImageBackdrop` shows at every
tier, because one optimised photograph is a fraction of that and it is what
lets the Whitchurch page show a real picture of the town on a phone.

## Still outstanding

**Five video clips were sent but did not arrive.** They were dragged from
the Photos app, which only keeps a temporary copy while a drag is in
progress; by the time they could be read, the temporary files were gone and
could not be found anywhere on the Mac. To use them, export them from Photos
(File, Export) to a folder and give me the path.

When they exist, a clip passed as `video` to `PageHeader` replaces the still
(see `areas.ts`). Clips want to be landscape, short, muted and a few MB.
Portrait phone footage has to be cropped to landscape, which costs
resolution.

**Still AI.** The three service cards (`service-build.jpg`,
`service-host.jpg`, `service-edit.jpg`) and the laptop in the home hero
(`hero-laptop.jpg`, which carries a real screenshot on its screen) are
still AI-generated. They illustrate build, host and edit rather than a
place, so a photograph of Whitchurch would not replace them honestly.

## The home page photograph in two planes

The first screen's clock photograph is split into a sky plane and a town
plane, so they can move apart a little as you scroll and move the pointer
(`src/components/premium/HeroDepth.tsx`). The cut is made by the Mac's own
"lift subject from background" (Apple's Vision framework), not by AI image
generation, and nothing is added to the picture: the sky is only continued
a few pixels below the rooflines with its own colour.

```bash
node scripts/hero-layers.mjs      # writes graded/hero-town.png and graded/hero-sky.jpg
node scripts/optimise-images.mjs
```

Re-run both if `graded/hero-clock.jpg` changes.
