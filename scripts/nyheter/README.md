# Nyhetsutkast

Writes a Norwegian blog article from the newest AI, web and search news, about three times a week, and opens it as a pull request for approval.

## How it runs

- `.github/workflows/nyhetsutkast.yml` runs Monday, Wednesday and Friday at 05:00 UTC, or by hand from the Actions tab ("Run workflow").
- If two drafts are already waiting for review, the run does nothing.
- `lag-utkast.mjs` reads the feeds in `kilder.json` (last 7 days), lets Claude pick a story that matters to a Norwegian small business, fetches the source page, writes the article in its own words, and runs a second pass with the Humanizer rules in `humanizer.md`.
- The draft is saved as `src/lib/content/blog/nyheter/<slug>.json`. The workflow builds the site to check it, then opens a pull request labelled `nyhetsutkast` and assigned to the repository owner.

## Approving

- **Merge** the pull request: Vercel deploys and the article is live.
- **Close** it: the draft is discarded, and the source is never suggested again (the workflow reads the `nyhetskilde:` marker from every earlier draft PR).
- To fix something first, edit the JSON file in the pull request.

## Setup (once)

1. Add the repository secret `ANTHROPIC_API_KEY` (Settings > Secrets and variables > Actions).
2. Turn on "Allow GitHub Actions to create and approve pull requests" (Settings > Actions > General).

## Changing it

- Sources: edit `kilder.json`. Every feed must be an RSS or Atom URL.
- Schedule: the `cron` line in the workflow.
- Model: set `NYHETER_MODEL` in the workflow (default `claude-opus-5-5`).
- Test without the API: `node scripts/nyheter/lag-utkast.mjs --dry-run` lists today's candidate stories.

`generated.ts` in the drafts folder is built from the JSON files by `bygg-indeks.mjs` before every `dev` and `build`, and is not committed, so open drafts never conflict with each other.

`humanizer.md` is copied from github.com/blader/humanizer (MIT, see `humanizer-LICENSE`).
