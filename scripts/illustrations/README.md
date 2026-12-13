# The painters

Two pictures on the homepage are painted by scripts here, with one shared kit (`../painter.py`: canvas helpers,
clouds, the water mirror, the stroke engine, paper grain, export):

- `fjord/build.py` paints the hero: one Norwegian fjord in three lights (`dag`, `natt`, `morgen`), into
  `public/images/hero/tegnet/`.
- `bjorvika/build.py` paints Bjørvika from Ekeberg under the northern lights for the section «Du snakker med den som
  bygger», into `public/images/bjorvika/`. See *The Oslo picture* below.

The site only loads the finished pictures. Nothing here runs during `npm run build` or on Vercel, so you only need
this when a painting itself should change.

## Set up once

Python 3.11 or newer. From the repo root:

```
python -m venv .venv-fjord
.venv-fjord\Scripts\python -m pip install -r scripts/illustrations/requirements.txt
```

Pillow must be able to write AVIF (version 11.3 or newer does). The folder `.venv-fjord/` is ignored by git.

## Paint the fjord

Two runs, one for the wide picture and one for the upright phone picture. Each takes several minutes.

```
.venv-fjord\Scripts\python -X utf8 scripts/illustrations/fjord/build.py public/images/hero/tegnet --master .fjord-master
.venv-fjord\Scripts\python -X utf8 scripts/illustrations/fjord/build.py public/images/hero/tegnet --master .fjord-master --phone
```

- The first argument is where the finished pictures go: `fjord-<light>-1280/1920/2560` as AVIF and WebP, and
  `fjord-<light>-mobil` from the `--phone` run.
- `--master` is where the full-size PNG of each light is saved. Always pass it: without it the PNGs land next to
  the finished pictures in `public/`. `.fjord-master/` is ignored by git.
- `--lights dag` paints one light only, which is the quick way to try a change.
- `--no-strokes` skips the brushwork and `--no-export` skips the AVIF/WebP files, for fast drafts.

## Rules the fjord follows

- All three lights share one geometry and one stroke map, so nothing moves when the hero dissolves between them.
  Change a shape and you must repaint all three.
- The area behind the headline is kept calm (`CALM` and `WORDS` in the script).
- The ferry must stay clear of the logo strip at 390, 768, 1440 and 1920 wide. Check after moving it.
- The village is plain houses; no church.
- The phone picture is a crop of the same painting (`PHONE` in the script) with the clouds behind its headline
  removed.

After repainting, look at the hero in all three lights on desktop and phone before committing.

## The Oslo picture

One run, about a minute, with the same Python environment:

```
.venv-fjord\Scripts\python -X utf8 scripts/illustrations/bjorvika/build.py public/images/bjorvika --master .fjord-master
```

- It paints the whole picture once in the fjord's night palette, then cuts it into the layers the page stacks:
  `oslo-himmel` (sky), `oslo-lys` (the aurora, transparent), `oslo-by` (city, fjord and foreground, transparent where
  the sky is) and `oslo-ferge` (the ferry, WebP only). Each layer comes in desktop widths and as `-mobil`, an upright
  crop centred on the picture's middle.
- The page animates the aurora layer and slides the ferry (`moment.tsx`, `.moment` in `a-klar-calm.css`). The ferry's
  place in `moment.tsx` is the box the script prints; if `FERRY` or the ferry's drawing changes, copy the new numbers
  over, and keep its whole way (170 units to the right) on open water, clear of the foreground trees.
- The aurora is held back behind the section's headline (`CALM` in the script) and fades out toward the layer's top
  and ends, because the page moves that layer.
- `quote-section.tsx` reuses `oslo-lys-1280` as its sky.
- No church or other religious building. Akershus is a floodlit wall with blunt towers.

## Changing the shared kit

`painter.py` is used by both painters. After a change there, repaint the fjord (both runs, all three lights) into a
scratch `--master` folder with `--no-export`, before and after, and compare the PNGs pixel for pixel; they were
identical when the kit was split out of the fjord script.
