# Branch history — claude/project-thread-ess6ic (Monitor General terms on a fixed clock)

**Original branch:** `claude/project-thread-ess6ic` (restarted from `main` after PR #468 merged)  
**PR:** see the PR that adds this note  
**Head commit at handoff:** pending  
**Status:** proposed

## Purpose
Close the §9.3 gap raised by the 2026-12-02 scenario review: what happens to the ten-year term when a Monitor General's term ends on schedule before a successor is confirmed. The editor chose a fixed clock on 2026-12-02, citing the Legat Consul's succession rules as the model.

## Changes and artifacts
- `constitution_data.json`: one sentence added to §9.3. Derived files regenerated with `npm run sync`: `docs/constitution-current.md`, `annotated.html`, `search-index.js`; previous pair preserved as `docs/archive/constitution/Constitution-261202.*`.
- `annotations.json`: §9.3 annotation extended.
- `pdf/constitution-current.pdf`, `quicksheet-monitors.html` and `pdf/quicksheet-monitors.pdf`.
- `constitutional-history.html`: entry `monitor-term-fixed-clock-261202`.
- `docs/WORKING-CONSTITUTIONAL-AMENDMENTS.md`: working amendment 5 with rationale.
- `scenario-deadlock.html`, `scenario-long-count.html`: describe the fixed clock instead of "the remainder of the original term".

## Results and verification
- `npm run sync`, `npm run build`, PDF checks and `npm run world:publish-check` run locally; results recorded in the PR.

## Decisions and lessons
- The term belongs to the office: the next term starts at the scheduled expiry; the Acting Monitor General serves within it; the late successor serves the remainder (matching §2.1 and §2.9(5)).
- §7.9 is satisfied because the shorter mandate is now stated expressly.
- A late successor counts as having served a full term for pool eligibility.
- Rejected: a full ten years from confirmation, because delays would move the calendar and break the 18-month spacing rule.

## Open follow-ups
- None identified for this change. Scenario reworks and new scenarios from the review remain separate work.

## Preservation and branch disposition
- Results live on `main` once merged.
- Branch name dependencies: not checked at time of writing.
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
