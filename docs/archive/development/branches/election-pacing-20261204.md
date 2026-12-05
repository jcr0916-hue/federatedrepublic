# Branch history — claude/project-thread-v4kna8

**Original branch:** `claude/project-thread-v4kna8`  
**PR:** pending at writing (see the PR that adds this note)  
**Head commit at handoff:** pending  
**Status:** proposed

## Purpose
Put John's December 4, 2026 election pacing plan in place. The plan sets results for the spring Year 14 election by January 22, 2027, with a hard limit in early February. It also records his decision on Reya Solt's term.

## Changes and artifacts
- **Milestones** live in the existing master clock, `docs/torenthia/STORY-CLOCK.md` ("## Milestones", M01–M15), so there is no parallel file. Ladders in `FISCAL-TRACKER.md` and `ELECTION-TRACKER.md` point to it. `agents/DESK-CLOCK.md` gives desks the in-world order only, never dates.
- **Pacing check:** `api/_newsroom-pacing.js` parses the table and gives each milestone a state (done, due, or overdue) plus an overall verdict. `npm run newsroom:pacing` prints it (`--all`, `--check`, `--date`).
- **Triage** (`api/_newsroom-triage.js`):
  - Opens with the pacing report.
  - Sends filings named `MILESTONE Mxx` to the editor first and never banks them.
  - While a milestone is overdue, keeps at most one other canon piece a day that is neither a milestone nor GO.
  - Files the report on a quiet day if a milestone is overdue.
- **Planner JSON retry** (`api/_newsroom-core.js`): a planner reply that isn't valid JSON gets one repair request. This fixes the Rhovane failure of 2026-12-04.
- **Desk cadence** (`agents/desks.json`):
  - Federal runs Mon/Wed/Fri.
  - Election Tracker runs Mon/Thu.
  - Korda and Public Opinion run every 2 weeks.
- **Assignments:**
  - Federal gets M02 and M01, both PENDING JOHN. They replace the "Three ways" article and the window-closing idea.
  - Monitors gets M03, which is decided.
  - Election Tracker gets campaign pieces.
  - `NEWSROOM-RULES.md` makes MILESTONE items the one exception to "don't decide outcomes".
- **Canon (John, 2026-12-04):** Solt's ten-year term runs from the spring Year 4 electoral period to the close of the spring Year 14 one. It is aligned so her successor's confirmation vote falls on the regular Election Day. This is recorded in `STORY-BIBLE.md`, `STORY-STATUS.md`, `_data/worldRegistry.json` (which also locks her pronoun, she, from the published text), the regenerated `KNOWN-NAMES.md`, and the image-agent notes. It is not yet in a published record; that is milestone M03.

## Results and verification
- `npm run test:newsroom-run`: 70 pass, including the new `scripts/newsroom-pacing.test.mjs` and two planner-retry tests.
- `test:world-registry`, `test:world`, `test:world-names` and `test:vercel-routes` pass.
- `npm run newsroom:pacing -- --check` passes. The full `world:publish-check` is left to CI.

## Decisions and lessons
- A separate `milestones.json` was drafted and then dropped, because John asked to extend the existing docs. The table in STORY-CLOCK is the single source.
- The pacing check is code rather than a model desk: it's cheap and deterministic. The Friday Story Clock desk keeps the judgment calls.

## Open follow-ups
- John confirmed the other three decisions on 2026-12-05 (window closes with its record at the end of Month 2; Election Day Year 14, Month 3, Day 24; the Year 15 Senate class with Corindal's seat uncontested). They are recorded in STORY-STATUS, the Story Bible's Corindal line, the Story Clock, DESK-CLOCK, both trackers and the Federal M01/M02 assignments. Each enters canon in print with its milestone record.
- Later MILESTONE items (M05 onward) go into assignments as John makes each call.

## Preservation and branch disposition
- Everything is retained on `main` after merge. Branch dependencies were not checked beyond this PR. Disposition follows the rolling cleanup policy.
