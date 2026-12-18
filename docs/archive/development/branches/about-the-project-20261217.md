# Branch history — claude/project-thread-ajxxzx (About the Project page)

**Original branch:** `claude/project-thread-ajxxzx` (restarted from `main` after PR #578 merged)  
**PR:** see the PR opened from this branch (number not established at writing)  
**Status:** proposed

## Purpose
John chose (2026-12-17) one FR "About the Project" page holding what the project is, project
numbers and a milestones timeline, instead of separate stats and timeline pages. Torenthia's
in-world stats stay on Republic at a Glance (`_data/stats.js`).

## Changes and artifacts
- `about.html`: intro, "By the numbers", "Milestones", "Follow along" (Bluesky, Facebook, RSS, Contact).
- `_data/site.js`: build-time counts of the framework only (articles, provisions, quick sheets,
  design-history entries; scenarios and diagrams already counted there).
- `_data/milestones.json`: real-world Constitution milestones (8); dates taken from the repository history.
- Linked from the About menu (`_data/navigation.json`), framework footer, and site search (`_data/siteSearch.js`);
  noted in `docs/README.md`.

## Results and verification
- `npm run build` and the site checks pass locally; page checked at desktop and phone widths.

## Decisions and lessons
- John (2026-12-18): no Torenthia statistics. Torenthia is a separate site and counts would take away from its nature; a first draft with a Torenthia row (records, people, State documents) was removed.
- John (2026-12-18): the FR site is for the Constitution; Torenthia milestones (Torenthia launch, Atlas, State documents, desks, own site, Who's Who) were removed from the timeline.
- The author is not named on the page, matching `sources.html`.
- Milestones before 2026-05-06 (revisions 1-117) are *not established* in the repository and are left out.
- Not included: a support/funding section (planned later) and the January 2027 election (not yet canon).

## Branch disposition
Pending: deleted by the rolling cleanup after merge.
