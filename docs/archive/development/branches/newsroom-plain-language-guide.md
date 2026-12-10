# Branch history — claude/project-thread-yophoo

**Original branch:** `claude/project-thread-yophoo`  
**PR:** #530  
**Status:** proposed (awaiting John's merge)

## Purpose
John (2026-12-09) asked for a basic, plain-language understanding of how the newsroom desks are made, run, instructed and retrieved, and noted he can't keep track of story arcs.

## Changes and artifacts
- `docs/torenthia/NEWSROOM.md`: new short "In plain terms" section at the top, linking to John's doc [How the newsroom desks work](https://claude.ai/artifact/GEwGVwC9N9RWVbR62aTrCy) (diagram of the daily flow, how desks are made and instructed, where filings go, how storylines are tracked, John's levers, a glossary).
- No code or desk behaviour changed.

## Decisions and lessons
- Extended the existing NEWSROOM.md rather than adding a parallel overview (John 2026-12-04: reuse existing docs).
- Storyline tracking: superseded by the Arcs table in STORY-CLOCK.md (PR #531); the guide points there. No separate at-a-glance page.

## Preservation and branch disposition
- Content lands on `main` on merge; handoff archived with it.
- **Branch disposition:** pending the post-merge rolling cleanup after the next World publishing run on `main`.
