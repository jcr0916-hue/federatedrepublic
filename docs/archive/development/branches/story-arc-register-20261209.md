# Branch history — claude/project-thread-fnbvo0 (story arc register)

**Original branch:** `claude/project-thread-fnbvo0`  
**PR:** opened from this branch on 2026-12-09 (see the PR list)  
**Head commit at handoff:** pending  
**Status:** shipped on merge

## Purpose
John (2026-12-09) can't keep track of planned story arcs: plans were spread across STORY-STATUS, STORYLINES-Y14, POLITICAL-CHARACTER-PLANNING, STORY-CLOCK decisions and chat, and only the election milestones had dates and a daily check. He chose "Arc register plus automatic checks" on a decision card.

## Changes and artifacts
- `docs/torenthia/STORY-CLOCK.md`: new `## Arcs` table (A01 to A11), with a check-by date, next step, plan pointer, owner and John's open call per arc, plus the rule that any plan John states gets a row the same day. M01 to M03 status cells now start with the record path, so the check can find the file (it was failing on `main`).
- `api/_newsroom-pacing.js`: `parseArcs`, `validateArcs`, `arcsStatus`, `renderArcs`. Arcs past check-by, due within 14 days, or marked `idea` are listed.
- `api/_newsroom-triage.js`: the daily triage prints the arcs below the election pacing. Arcs never bank a filing or force a run.
- `scripts/newsroom-pacing.mjs`: prints arcs; `--check` validates both tables and that arc owners are roster desks (or `editor`).
- Story Clock desk: `until` removed from `desks.json` (permanent), `STORYLINES-Y14.md` added to its sources, an Arcs section in its brief, and a first arcs review assignment.
- `docs/torenthia/NEWSROOM.md`: describes the Arcs table and the permanent clock desk.
- Tests in `scripts/newsroom-pacing.test.mjs`; the roster test in `scripts/newsroom-triage.test.mjs` now expects no `until` on the clock desk.

## Results and verification
- `npm run test:newsroom-run`: 75 passed, 0 failed.
- `npm run newsroom:pacing -- --check`: 15 milestones and 11 arcs valid.

## Decisions and lessons
- Reused STORY-CLOCK.md and the existing pacing code rather than a new tracker file (John's standing rule).
- No separate "at a glance" page: the weekly ops review gives John a one-line-per-arc summary built from the table.
- The Rehn and Corindal arc has a row with no plan, by John's earlier request for no spoilers.

## Open follow-ups
- A11 (an Indigenous Kelvant Governor John half-remembers) needs John to keep or drop it.
- The scheduled daily and weekly reviews' prompts are updated outside the repo to report arcs.

## Preservation and branch disposition
- Everything is on `main` after merge. Branch name dependencies: none known (not checked against deployments). Disposition: deleted by the rolling cleanup after merge.
