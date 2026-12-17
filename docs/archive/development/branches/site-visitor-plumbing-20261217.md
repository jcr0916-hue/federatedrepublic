# Branch history — claude/project-thread-ajxxzx

**Original branch:** `claude/project-thread-ajxxzx`  
**PR:** see the PR opened from this branch (number not established at writing)  
**Status:** proposed

## Purpose
"Plumbing" before showing the sites to visitors (John, 2026-12-17). A first-visitor audit of both
sites (723 pages crawled, desktop and phone) found no broken links but gaps in search and
sharing basics. This branch fixes the small ones; analytics, an About-the-project page with
project numbers and a milestones timeline are separate.

## Changes and artifacts
- `lib/site-head.mjs` + `siteHead` transform in `eleventy.config.mjs`: every page gets a canonical
  URL on the site that owns it, og:title/description/url/type fallbacks, the record's `worldBlurb`
  as description where missing (76 NRS pages had none), the FR share card where a framework page
  had no og:image (82 pages), and an RSS link on Torenthia pages. Existing tags are never replaced.
- `feed.html` → `/feed.xml`: RSS of the 50 newest records by real publication time.
- `robots.txt` per sister site (flagged builds); the framework host disallows `/_torenthia/`.
- `images/seal-share.png` (1200×630 link-preview card, made from `images/seal.png`); home page uses it.
- WebP copies of `rhondel-cityscape`, `varek-mountain-landscape`, `lake-varda-crossing`
  (masters kept); pages and `_data/currentFiles.json` point at the WebP.
- Trackers: `docs/torenthia/MULTIMEDIA-INDEX.md`, regenerated `IMAGE-INVENTORY.md`/`image-inventory.json`,
  project picture list; `docs/torenthia/PUBLISHING.md` notes the feed.
- Tests: `scripts/site-head.test.mjs` (in `test:sites`); `public-assets.test.mjs` copies the new lib.

## Results and verification
- Local: `npm run build`, `check:sites`, `test:sites` (15 pass), `test:vercel-routes`, `test:assets`,
  `check:discovery`, `test:world-published`, `test:world`, `test:polls`, `test:rail` all pass;
  `scripts/build-sites.mjs` stages 86 framework + 639 Torenthia pages with both robots.txt files and feed.xml.
- Full `world:publish-check` left to CI.

## Decisions and lessons
- Torenthia home canonical is `https://torenthia.org/torenthia.html`, not the bare origin: the
  sister-site link rewrite treats a bare `torenthia.org/` as the framework home.
- Not done here: a host redirect sending torenthia.org copies of FR pages (e.g. `/scenarios.html`)
  to thefederatedrepublic.org. Canonical tags cover search ranking; a redirect would need a routes change.
- Other large PNG cityscapes on State pages (calden, dorven, terenne) still have no WebP copy.

## Branch disposition
Pending: deleted by the rolling cleanup after merge.
