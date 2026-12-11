# The fjord painter

`build.py` paints the homepage hero: one Norwegian fjord in three lights (`dag`, `natt`, `morgen`). The site only
loads the finished pictures in `public/images/hero/tegnet/`. Nothing here runs during `npm run build` or on Vercel,
so you only need this when the painting itself should change.

## Set up once

Python 3.11 or newer. From the repo root:

```
python -m venv .venv-fjord
.venv-fjord\Scripts\python -m pip install -r scripts/illustrations/fjord/requirements.txt
```

Pillow must be able to write AVIF (version 11.3 or newer does). The folder `.venv-fjord/` is ignored by git.

## Paint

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

## Rules the picture follows

- All three lights share one geometry and one stroke map, so nothing moves when the hero dissolves between them.
  Change a shape and you must repaint all three.
- The area behind the headline is kept calm (`CALM` and `WORDS` in the script).
- The ferry must stay clear of the logo strip at 390, 768, 1440 and 1920 wide. Check after moving it.
- The village is plain houses; no church.
- The phone picture is a crop of the same painting (`PHONE` in the script) with the clouds behind its headline
  removed.

After repainting, look at the hero in all three lights on desktop and phone before committing.
