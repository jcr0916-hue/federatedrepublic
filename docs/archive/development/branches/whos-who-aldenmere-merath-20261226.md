# Branch history — claude/project-thread-g24o8u

**Original branch:** `claude/project-thread-g24o8u`  
**PR:** see the PR that adds this note  
**Head commit at handoff:** pending  
**Status:** proposed

## Purpose
John (2026-12-26) noted that Aldenmere and Merath have no one in the Who's Who.

## Changes and artifacts
- `_data/whoswho.js`, `torenthia-people.html`: a Republic-level person whose registry `chart` has a `home` is listed again under that State or Territory, in a group called "On the national stage". They are counted once. Aldenmere now shows Pell Sandris and Nadia Sorrel; Selvane, Rhovane, Harren, Corindal and Korda gain their national figures too.
- `_data/worldRegistry.json`: Senna Darel (she), Chair of the Merath Executive Council in Year 9, already published in Merath test 01 but never tracked. A look-alike note separates her from Maren Dael.
- Trackers: KNOWN-NAMES (regenerated), Story Bible, Story Status, idea board log, both State pages, both desk briefs and notes, image guide, picture queue (P-128), and the picture list in the project files.
- `scripts/people.test.mjs`: checks the home-State listing.

## Results and verification
- See the PR description for the checks run and their results.

## Decisions and lessons
- Cause of the gap: the chart lists each person in one place, so Aldenmere's two national figures appeared only under the Republic; Merath's only named official was in a State test and not in the registry.
- New canon, approved by John 2026-12-26 on a decision card: nine sitting officers (Aldenmere: Tighe, Birkett, Fairlie, Umber; Merath Executive Council: Okoro, Penhallow, Bellamy, Quillon, Langholm). Only the approved facts are used; parties, terms and election history stay open. Tighe, Umber and Okoro have profile pages. "Umber" is never matched alone in name pop-ups (it is a color word).

## Open follow-ups
- Portraits P-128 to P-137: done 2026-12-27, see `picture-queue-round-6-20261227.md`.

## Preservation and branch disposition
- Results live on `main` after merge. Dependency review and disposition: not yet checked; handled by the rolling cleanup.
