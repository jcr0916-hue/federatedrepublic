# Branch history — claude/project-thread-ess6ic (scenario reworks and merges)

**Original branch:** `claude/project-thread-ess6ic` (restarted from `main` after PR #470 merged)  
**PR:** see the PR that adds this note  
**Head commit at handoff:** see the PR  
**Status:** proposed

## Purpose
Carry out the reworks and merges from the 2026-12-02 scenario review, approved by the editor on 2026-12-03. Reworked scenarios now follow the review's pattern: one person or institution under pressure, a dated record entry, and a closing "What this tests."

## Changes and artifacts
- `scenario-coordination-failure.html` (The Stalemate): rewritten. A foreign cyberattack produces competing Consul orders over grid security; §2.14 suspends both disputed actions; the Civic Consul refuses a §2.14.a lead and takes the domain dispute to the Supreme Court (§4.5(5)), which splits the ground three ways. Replaces a story built on the removed balance regime.
- `scenario-the-objection.html`: removed the structural-balance regime and the 90-day return-to-balance plan; the notice now relies on an MA assessment of pending legislation (§12.2(2)) and the Year 12 report under §12.1.b; the remedy is ordinary legislation; no "signing".
- `scenario-critical-finding.html`: rewritten. The LM finding and the §9.5.a response, a refused attempt to remove the Monitor over the finding, then a full §9.7.a suspension and §9.9 removal for a concealed interest (§9.9.a); the finding survives.
- `scenario-automatic-floor.html`: rewritten to show what the interim appropriation covers and what stops under §12.2(4); removed the wrong §4.5 citation.
- `scenario-the-audit.html`: rewritten. Assembly inaction transfers the second-audit determination to the Senate (§15.2.a(4)); an inconclusive Senate vote decides nothing; the second vote makes Velmora a State. States the changed figures (21 States, 3 Territories, 42-seat Senate), as the test-conditions rules require.
- `scenario-sponsoring-state.html`: rewritten without "Gate 1/Gate 2"; vested residency (§6.1), federal-only removal (§6.2(1)), and a §6.2(2) challenge to a nationality-sorting criterion with a remand remedy.
- Merged: `scenario-the-restoration.html` into `scenario-the-third-strike.html` (new section `#restoration` with the Senate seat arithmetic, and a closing finding); `scenario-first-nomination.html` into `scenario-the-holdout.html` (new section `#first-nomination`, figures corrected: 16–24 is five short of 21). Both old pages removed.
- `vercel.json`: 308 redirects from the two removed pages to the sections that absorbed them; `scripts/vercel-routes.test.mjs` covers them.
- `_data/scenarioBridges.json`: summaries and provisions for reworked pages; entries for removed pages deleted; links to them repointed or removed.
- `api/navigator.js`: removed entries for the merged pages; keywords updated for reworked pages.

## Results and verification
- `npm run world:publish-check` passed through every step; the route test first failed on a stale local `.cache/sites` build, and passed after `npm run check:sites` rebuilt it. `python3 scripts/check-scenarios.py`: 59 scenarios.
- Each changed page checked at 390px; no horizontal scroll.

## Decisions and lessons
- Merges use redirects so old links keep working.
- New names were checked against Torenthia canon; "Meridian" (canon) was avoided.

## Open follow-ups
- None from the review's plan. Scenario checker still does not validate the second endpoint of a § range.

## Preservation and branch disposition
- Results live on `main` once merged.
- Branch name dependencies: not checked at time of writing.
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
