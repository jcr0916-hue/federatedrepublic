# Branch history — claude/project-thread-qphwts (rounds 7 and 8 portraits)

**Original branch:** `claude/project-thread-qphwts`  
**PR:** see the PR that adds this note  
**Head commit at handoff:** pending  
**Status:** proposed

## Purpose
Add the six portraits John made: three legal figures (P-138 to P-140) and the three new Korda ballot candidates (P-141 to P-143), before the ballot opens January 4, 2027.

## Changes and artifacts
- `images/<Name>.png` masters and 400 px `-face.webp` thumbnails for all six; registry `chart.portrait` set for the three legal figures.
- `_data/ballot.json`: `"portrait": false` removed for the three candidates, so the ballot and voter guide show portraits instead of initials.
- Trackers: picture queue, image guide look-sheets, image inventory, story bible, and the picture list in the project files.

## Results and verification
- Each picture was viewed against its queue line and compared with all existing portraits. Check results are in the PR description.

## Decisions and lessons
- No pronouns are recorded for the ballot candidates. Closest pairs, kept apart by notes in the look-sheets: Morrow and Anja Serin; Hobart and Renn Alder.

## Open follow-ups
- None identified for pictures: the queue is empty, and everyone on the Who's Who chart and the reader ballot has a portrait.

## Preservation and branch disposition
- Results live on `main` after merge. Dependency review and disposition: not yet checked; handled by the rolling cleanup.
