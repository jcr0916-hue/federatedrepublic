# Branch history — claude/project-thread-r22l6n (Supreme Court seat classes)

**Original branch:** `claude/project-thread-r22l6n`  
**PR:** https://github.com/jcr0916-hue/federatedrepublic/pull/529  
**Head commit at handoff:** see PR head  
**Status:** shipped

## Purpose
Give the nine Torenthia Supreme Court justices term classes and dates, and place Herbert Sole as a planned nominee (John, 2026-12-09).

## Changes and artifacts
- `_data/worldRegistry.json`: justices' roles and Who's Who chart lines/stories carry seat-term dates; Sole's Pool admission (NRS 033) and planned nomination.
- `_data/worldClocks.json`: `sc-seat-cycle` instantiated (scheduled, due Y14 M7); Fiscal Equalization summary keeps the NRS 272 sentence.
- STORY-STATUS (entry, Supreme Court section, regenerated dashboard), STORY-BIBLE, KNOWN-NAMES (regenerated), STORYLINES-Y14, PUBLISHING, POLITICAL-CHARACTER-PLANNING.

## Results and verification
- test:world, test:chronology, test:world-registry, check:world-registry, test:world-names, check:world-meta and build pass.

## Decisions and lessons
- Founding Court seated Y2 M7 (inside the 24-month founding schedule). Classes from a recorded random draw: Y14 M7 Mevra, Careth, Aldren; Y18 M7 Halvath, Vrentis, Corse; Y22 M7 Imen, Doran, Norven.
- Three seats open together after the Y14 M3 D24 election; the sitting Senate confirms.
- Sole was one of the nine unnamed admissions in NRS 033, so no published text changed. Thoss's §7.10(4) mentor disclosure is routine (John: the link is public).
- Rejected: opening only one seat (would need an invented death or resignation).

## Open follow-ups
- Name the Temporary Associate Justices and the other two nominees when the desks reach Y14 M7; confirmation outcomes are open.

## Preservation and branch disposition
- All results are on `main` after merge. Branch name dependencies: not checked. Branch disposition follows BRANCH-LIFECYCLE.md; no deletion authorized by this merge.
