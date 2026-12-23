# Branch handoff: ballot candidate portraits (P-093 to P-118), December 23, 2026

- **Branch:** `claude/project-thread-sxg7n9`
- **Purpose:** add the picture agent's 26 candidate portraits for the reader ballot and voter guide.

## Shipped
- `images/`: 26 masters and 400 px `-face.webp` thumbnails.
- News 120, 125 and 143: Halsey Maddox changed from "he" to "she" to match the portrait (John, 2026-12-23).
- Trackers: look-sheets (`02-characters.md`), queue rows, `M16-BALLOT.md`, `STORY-BIBLE.md`, image inventory.
- No registry or Known Names change: the candidates are not registered, and no pronouns are recorded from the pictures (John, 2026-12-20). The pictures appear on no page until the ballot page is built.

## Unresolved
- Redos P-119 (Maren Dael) and P-120 (Yena Corran) have not arrived.

## Reuse
- Search published text for a person's pronouns before writing a queue line. The P-113 line left the look open and missed this.

## Checks run
- build, check:assets, check:world-registry, check:world-published, and the world-registry, assets, sites, world-names, world, world-published, world-publish, world-packet and optimize-images tests: all pass.

## Branch disposition
Pending: deleted by the rolling cleanup after merge.
