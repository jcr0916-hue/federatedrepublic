# Branch history — claude/project-thread-ess6ic (staggered terms on a fixed clock)

**Original branch:** `claude/project-thread-ess6ic` (restarted from `main` after PR #468 merged)  
**PR:** #469  
**Head commit at handoff:** see the PR  
**Status:** proposed

## Purpose
Close the gap raised by the 2026-12-02 scenario review: what happens to a fixed term when it ends on schedule before a successor is confirmed. The editor chose a fixed clock on 2026-12-02, citing the Legat Consul's succession rules, then asked that it be stated once and apply wherever the Constitution fixes and staggers terms (Supreme Court justices and Monitor Generals), leaving the Monetary Authority's statutory terms to the Legislature.

## Changes and artifacts
- `constitution_data.json`: §7.9 numbered (1) and given paragraph (2), the fixed clock; §4.4(5) replaced to follow it; §9.3 gains one sentence pointing to it and keeping the full-term count for Monitor pool eligibility. Derived files regenerated with `npm run sync`: `docs/constitution-current.md`, `docs/constitutional-quickref.md`, `annotated.html`, `search-index.js`; previous pair preserved as `docs/archive/constitution/Constitution-261202.*`.
- `annotations.json`: §7.9, §4.4 and §9.3 hand-edited and flagged `edited`; eight neighbors (§4.1, §4.2.a, §4.3, §4.4.a, §7.5, §7.8, §9.2, §19.10) went stale only through their context packets, were checked for term wording, and re-hashed. `annotations:status`: 177 fresh.
- `pdf/constitution-current.pdf`, `quicksheet-monitors.html`, `quicksheet-judiciary.html` and their PDFs.
- `_data/glossary.json` (§7.9 entry), `_data/worldClocks.json` (Supreme Court seat cycle).
- `constitutional-history.html`: entry `fixed-term-clock-261202`.
- `docs/WORKING-CONSTITUTIONAL-AMENDMENTS.md`: working amendment 5 with rationale.
- `scenario-deadlock.html`, `scenario-long-count.html`: describe the fixed clock and cite §7.9(2). The Holdout already has a justice serving the remainder of a mid-term vacancy and needed no change.

## Results and verification
- `npm run sync`, `npm run build`, PDF checks and `npm run world:publish-check` run locally; results recorded in the PR.

## Decisions and lessons
- The term belongs to the seat: the next term starts at the scheduled expiry, any acting or temporary officer serves within it, and the late successor serves the remainder (matching §2.1 and §2.9(5)).
- Stated once in §7.9 (One Home Rule); §4.4(5) and §9.3 point to it. §7.9(1) is satisfied because paragraph (2) says the Constitution itself shortens the term.
- Reach is limited to terms the Constitution fixes and staggers. Monetary Authority terms are statutory (§12.1.a, §3.9).
- A late Monitor successor counts as having served a full term for pool eligibility. Justices need no such rule (§4.2.a).
- Rejected: a full term from confirmation (delays would move the calendar); a Monitor-only sentence (left the Court's gap open); covering the Monetary Authority.

## Open follow-ups
- None for this change. Scenario reworks and new scenarios from the review remain separate work.

## Preservation and branch disposition
- Results live on `main` once merged.
- Branch name dependencies: not checked at time of writing.
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
