# State page combined news feed

- **Branch:** `claude/project-thread-4bhxbk`
- **Purpose:** John found State news confusing because it appeared in three lists on each State profile. He chose (2026-12-07) one combined feed, and asked for different colors for State and national items.

## Shipped
- `_includes/state-profile.njk`: the separate "<State> State Record" and "In the public record" lists are replaced by one "What's happening in <State>" feed. It shows the ten newest records tagged with the State, with at most four routine State record entries. State record items are gold and labeled "State record". National items (newspapers, court, dispatches, National Record System) are navy and carry their own label. Links go to the full place archive and the State's record system.
- Federal scenarios and historical tests are grouped under one "<State>'s past" heading. The "Explore <State>" rail moved to the end of the page, and its duplicate "What is happening" card became a link to the State's provisions and historical tests.
- `eleventy.config.mjs`: added the `stateFeed` and `stateFeedTop` filters and removed the unused `stateCoverage` and `stateRecords` filters.
- `docs/torenthia/PUBLISHING.md`: updated the record-system and jurisdiction-discovery notes.

## Tests
- Eleventy build passed (617 files). Passing suites: sites, torenthia-look, state-tests, related-rail, cross-links, world-publishing, world-published, world-coverage, state-constitution-display and vercel-routes (63 tests, 0 failures). Every State page was checked for 4 gold and 3–6 navy items.

## Notes
- Desk filings need no changes: the feed is built from the existing `worldJurisdictions` and `worldRecordSystem` metadata.
- Rejected alternatives: tabs (would hide content) and simply tidying the three lists (would still leave three lists).
- Territory profiles (Solara, Morantine) were not changed.
- Branch disposition: pending the rolling cleanup after merge.

## Follow-up (2026-12-08)
- John noticed that Varek's page still had a hand-written "Latest reporting from Varek" card list, which repeated the new feed. That list was removed from `torenthia-state-varek.html` and `torenthia-state-corindal.html`, the only two State pages that had one.
- Checked all 12 State pages: no other record lists remain. The prose sections titled "<State> in the current record" (Aldenmere, Caldenmere, Rhovane) are part of the feature stories, not feeds, so they were kept.
- Territory pages were first left alone (see the next item).
- Territories (John, 2026-12-08): the feed moved into a shared include, `_includes/jurisdiction-feed.njk`, and its CSS moved to `site.css`. Solara, Morantine and Verdmont now use it in place of their "Related public records" card grids, and their duplicate "What is happening" rail cards were removed. Gold "Territory record" = a routine NRS filing (`worldMundane: true`) that lists the Territory first in `worldJurisdictions`. Navy = everything else. The `stateFeedTop` filter was replaced by `feedTop` and `feedIsLocal`. Korda has no Territory profile page (only a dossier and its Compact), so it was not changed.
- Korda profile (John, 2026-12-08): added `territory-korda.html`, built only from published facts (stats ledger, the Compact Background, the dossier). It has the feed, a Compact section and a link to the dossier as the current file. The directory card, `_data/whoswho.js`, `_data/territorialCompactsMeta.json` (Compact page back-link) and the Compact display test now point to the profile, and the directory still links to the dossier as well. Open item for John: the Korda (and Kelvant) summaries in `_data/stats.js` still say the Convention is "underway", although the dossier records the 28–5 adoption of the Northern Lake Settlement (NRS-Y13-0750). John approved updating both summaries to match the record on 2026-12-08, and they were updated in this PR.
