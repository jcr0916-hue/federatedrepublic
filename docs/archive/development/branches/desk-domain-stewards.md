# Branch history — claude/project-thread-olbr9w

**Original branch:** `claude/project-thread-olbr9w`  
**PR:** see the PR opened from this branch (number assigned at creation)  
**Head commit at handoff:** pending  
**Status:** proposed

## Purpose
John (2026-12-05) wants each newsroom desk to act as the steward of its domain: dig into it, fill out the world (State government structure and State government people above all), offer ideas and opinions, and start filling in people profiles. John keeps final say: nothing is canon until he approves it. The election pacing plan (PR #480) must not slip.

## Changes and artifacts
- `docs/torenthia/agents/NEWSROOM-RULES.md`: new "Your domain: you are its steward" section (DOMAIN: builds, HISTORY: pieces, PROFILE: filings in the registry/Who's Who shape, `Desk view:`, priority below milestones and GO). John clarified the same day that this is an expansion: desks keep writing stories, and domain work is an option on any run, not a quota, so the first draft's one-a-week cap was dropped. Two limits reworded so profiles and naming holders of existing offices are allowed.
- `api/_newsroom-core.js`: `domainType(title)`; a DOMAIN:/HISTORY:/PROFILE: title forces track `idea`. Planner and writer prompts mention domain work. No new inbox kind (the deployed Worker accepts only its seven kinds), so domain builds use `other` and profiles `character`.
- `api/_newsroom-triage.js`: domain filings are always ideas, are moved to `idea-board` if the model routed them elsewhere, and are labeled `WORLD-BUILDING ·` / `PROFILE ·`.
- Twelve State `BRIEF.md` files: a "Known and missing" domain map seeded from each State constitution, the story bible and `KNOWN-NAMES.md`.
- Eleven State `ASSIGNMENTS.md` files: the paused "State test pitch round" moved from `## Open` to `## Paused until the election results publish`. GO'd backdated tests (Arvane harbor shuttle, Orath ordinance) stay open.
- `IDEA-BOARD.md`, `NEWSROOM.md`, `STORY-CLOCK.md`: World-building and Profile cards, GO means "make it canon" with every tracker updated in one PR, cadence note.
- Test: `scripts/newsroom-triage.test.mjs` (domain work is always an idea and lands on the idea board).

## Results and verification
- `npm run test:newsroom-run`: all tests pass, including the new one.
- Not tested live: the first real DOMAIN:/PROFILE: filing and how the Central Editor cards it.

## Decisions and lessons
- Reuse the idea board for approval instead of a new channel; GO on a domain card means "make canon," not "assign."
- Rejected: a new `domain` inbox kind (needs a Worker redeploy by hand); a standing "domain" open assignment (would make every State desk run weekly and could never skip).
- Rejected for now by John: extra State domain runs. Revisit after 2027-01-22.
- Profile fields mirror the Who's Who `chart` object (place, group, line, story) from the Who's Who thread's branch `claude/project-thread-68mloy`.

## Open follow-ups
- Moving the paused test-pitch rounds out of Open means those State desks drop from weekly (open-assignment) runs to their configured every-other-week cadence until the rounds return.
- The idea board page itself is unchanged; cards are told apart by the `World-building:` / `Profile:` title prefix.
- After 2027-01-22: move the test-pitch rounds back under Open and consider more domain runs.

## Preservation and branch disposition
- Everything is in the PR's files on `main` once merged.
- Branch dependencies: none known (no deployment or automation names this branch); checked open PRs at handoff.
- **Branch disposition:** delete through the rolling cleanup after merge.
