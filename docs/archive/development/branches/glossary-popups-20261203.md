# Branch history — claude/project-thread-jho2c5

**Original branch:** `claude/project-thread-jho2c5`
**PR:** [#473](https://github.com/jcr0916-hue/federatedrepublic/pull/473)
**Status:** shipped (merge approved by John, 2026-12-03)

## Purpose
John (2026-12-03, on his phone): drop the standalone Glossary page and build the definitions into the site as pop-ups, so readers can keep reading. Build on the existing pop-ups, only for words or concepts not in common use, and keep the box fully on screen on a phone (the old bubble was cut off past the left edge).

## Shipped in this PR (on merge)
- `glossary.html` removed. `/glossary` and `/glossary.html` redirect (308) to `/annotated.html` (`vercel.json`).
- Glossary links removed from the Learn menu (`_data/navigation.json`), the Torenthia menu (`_data/navigationTorenthia.js`), the footer, the home page Learn cards and the service worker's offline list (cache bumped to `fr-v39`).
- `_data/glossary.json`: 32 uncommon terms added from the old page (e.g. Suspensive Veto, Reconsideration Notice, Council of Ministers, Joint Monitor Council/JMC, National Voting System/NVS, Non-Refoulement, Social State). New fields: `ref` (anchor of the defining provision) and `aliases` (plurals, acronyms). Assembly and Senate set to `autoMatch: false` as common words; they stay in the data for search.
- `eleventy.config.mjs` glossaryDefine: matches aliases; on `annotated.html` the first use in each Article is marked (readers jump straight to an Article); never inside buttons, labels, options, summaries or Quick Sheet titles; links `glossary-pop.css` and `glossary-pop.js` into every page that has a defined term.
- `glossary-pop.js` / `glossary-pop.css` (new; pop-up styles moved out of `site.css`): tap or click opens one shared box with the term, the definition and a link to the provision. On phones (≤640px) it is a panel along the bottom inside 12px margins; on wider screens it sits beside the term, clamped inside the window. Escape, the × button or a tap elsewhere closes it. Without JavaScript the old hover/focus bubble still works.
- Site search: defined terms now jump to their provision instead of the glossary page; the "Glossary" page entry is gone. The Navigator no longer suggests glossary links.

## Results and verification
- A shorter term could match inside a longer term's pop-up text (caught by `check-scenarios.py` in CI); fixed with placeholders in the transform.
- Built with Eleventy: 550 files; 1,444 marked terms on 414 pages.
- Playwright, iPhone 13 profile: every pop-up on `scenarios.html` stayed inside the screen (16 of 16); `annotated.html` panel at x=12, width 366 of 390. Desktop 1280px: 40 terms on `annotated.html`, 0px overflow. No page errors.
- Tests passing: vercel-routes, sites, site-search, navigator-deterministic, public-assets, rail, cross-links; `check:sites` and `check:discovery` pass.

## Decisions and lessons
- Rejected: a pop-up for every glossary entry. Common words (Assembly, Senate, Jury Service, Term Limits, Inhabitant, Legal Resident) are left plain.
- Terms whose names never appear in the site's prose were not carried over (Declaration of National Emergency, Emergency Governance Protocol, Monitor Misconduct Suspension, Legislative Declaration of Defense, Severe Contraction Protocol, National Fallback Election, Expedited Military Review). Their substance remains in the Constitution and annotations. The old page text is in git history (`git show <base>:glossary.html`).
- Nav changes were limited to removing Glossary because a separate thread is reworking the phone menu.

## Open follow-ups
- None identified beyond John's review of the wording and which terms count as uncommon.

## Preservation and branch disposition
Results live on `main` once merged. Branch disposition is pending the rolling cleanup after the next World publishing run; the deletion or retention will be recorded in the cleanup ledger. **Deletion approval:** not granted by this note.
