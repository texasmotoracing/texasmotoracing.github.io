# Texas Moto Racing — team site (Next.js)

Next.js 15, App Router, TypeScript, static export. No database, no server — it builds to plain HTML in `out/`.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit content

**Everything editable is in `data/site.ts`** — copy, links, deadlines, subteams, sponsorship tiers.
You should not need to touch a component to change words or numbers.

Three things to set before you share the site (search `TODO` in `data/site.ts`):

| Key | Set to |
|---|---|
| `links.interestForm` | your Google interest form URL |
| `links.application` | your Google member application URL |
| `links.instagram` | your Instagram profile URL |

The hero and the deadlines section count down to `nextDeadline.dueISO`. When a milestone is submitted, point it at
the next one and move `current: true` to that entry in `milestones` (mark the finished one `done: true`).

Each part of the site is its own page, so nobody has to scroll past everything else: the home page is the film,
the countdown and one tile per page (`tiles` in `data/site.ts`); /bike/ has "Strip it down" (3D) and the blueprint
drawings with the spec sheet; /competition/, /calendar/, /team/, /sponsor/, /join/ and /contact/ hold the rest.
The header and footer links come from `sections`.
The look is the team's own: night-race navy, burnt orange and cream, Barlow Condensed, and parallelogram buttons and
diagonal stripes taken from the speed mark.

## The bike on the home page (3D, film, drawings)

The bike assets on the home page all come from the master SolidWorks assembly:

| File | What it is |
|---|---|
| `public/models/tmr_bike.glb` | Web 3D model for "Strip it down" (`components/Examine.tsx`, `lib/bikeStage.js`) |
| `public/film/hero*.mp4`, `hero-poster*.jpg` | 10 s looping hero film rendered from that model |
| `public/drawings/side.png`, `front.png` (and the `-blueprint` copies the site shows, made by `tools/blueprint.py`) | Line drawings for the machine section (1000 px per metre) |
| `public/renders/` | Studio renders and the per-system renders on the subteam panel |

To refresh them after a CAD change: export the master assembly to STL with one file per component (Options →
Export → STL: binary, mm, "Save all components of an assembly in a single file" off, "Do not translate STL output
data to positive space" on; unhide the side fairing first), then run
`python tools/stl2glb.py <stl folder> public/models/tmr_bike.glb`.
Camera angles, chapter text and callouts are in `examine` in `data/site.ts`; part offsets for the exploded view and
the paint colours are at the top of `lib/bikeStage.js`. The engine is the organiser's model, heavily simplified so it
shows as a shape only.

`three` is a dependency now; `npm install` picks it up.

## Deploy

### GitHub Pages (free, recommended)
1. Push this folder to a GitHub repo (`main` branch).
2. Repo **Settings → Pages → Source → GitHub Actions**.
3. Push again (or run the workflow manually). The included workflow builds and publishes it.
   - Repo named `texasmotoracing.github.io` → site at `https://texasmotoracing.github.io`
   - Repo named anything else (e.g. `website`) → `https://<user>.github.io/website/` — the workflow sets the base path automatically.

### Vercel
Import the repo at vercel.com. No configuration needed; it detects Next.js. Leave `NEXT_PUBLIC_BASE_PATH` unset.

## Structure

```
app/           layout (fonts, metadata), the home page and the sub-pages
components/    one file per section, top to bottom
data/site.ts   all copy, links, dates and lists
public/logos/  the crest, number board, speed mark, icon, UT silhouette
```

## Logos
The Longhorn silhouette in `public/logos/ut-white.png` is a UT trademark used under the team's approval.
Replace it with the vector file from UT Trademark Licensing when you have it — and don't reuse it elsewhere
without checking the usage guidelines that came with the approval.
