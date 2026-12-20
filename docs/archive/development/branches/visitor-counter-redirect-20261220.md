# Branch history — claude/project-thread-ajxxzx (visitor counter, torenthia.org redirect, State photos)

**Original branch:** `claude/project-thread-ajxxzx` (restarted from `main` after PR #579 merged)  
**PR:** see the PR opened from this branch (number not established at writing)  
**Status:** proposed

## Purpose
John (2026-12-20): "implement the website refinements and the counter" — the three items left
after PRs #578 and #579.

## Changes and artifacts
- **Visitor counter:** Vercel Web Analytics is on for project `federatedrepublic` (its settings
  already showed an enabled date, but no page loaded the script, so nothing was counted).
  `lib/site-head.mjs` now adds the Vercel script (`/_vercel/insights/script.js`, cookie-free) to every
  page of both sites. `scripts/public-assets.mjs` and `scripts/check-sites.mjs` treat `_vercel/` like
  `api/`: served by Vercel, not files.
- **Redirect:** a `vercel.json` route sends framework pages requested on torenthia.org
  (e.g. `/scenarios.html`) to thefederatedrepublic.org with a 308. It uses the same page-name rule as
  `lib/sites.mjs`; 404, assets, feed, robots and sitemap stay on torenthia.org.
- **Photos:** WebP copies of the 13 State and Territory place photos (about 3 MB → 0.2-0.3 MB each);
  pages point at them, PNG masters kept. Trackers: MULTIMEDIA-INDEX, image inventory (regenerated),
  project picture list.
- Tests: `site-head.test.mjs` (analytics once per page), `vercel-routes.test.mjs` (redirect and what stays).

## Results and verification
- Local: build, `check:sites`, `test:sites`, `test:assets`, `check:discovery`, `test:vercel-routes`,
  `test:world-published` pass. Every page of the flagged Torenthia build is outside the redirect;
  every framework page except 404 is inside it.

## Decisions and lessons
- The legacy `/_vercel/insights/script.js` path answers on both hosts despite the host routes.
- Visitor numbers are read in the Vercel dashboard (Analytics tab) or with the Vercel MCP `get_web_analytics` tool.

## Branch disposition
Pending: deleted by the rolling cleanup after merge.
