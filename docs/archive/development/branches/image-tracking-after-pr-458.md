# Branch history — claude/project-thread-ffuh7c (second use)

**Original branch:** `claude/project-thread-ffuh7c`, restarted from `main` after PR #458 merged  
**PR:** see the PR that adds this note  
**Head commit at handoff:** pending  
**Status:** proposed

## Purpose
Bring the image tracking lists in line with PR #458 (justice names and portraits, five sparkle-free portraits).

## Changes and artifacts
- `scripts/image-inventory.py`: removed the five cleaned portraits from `SPARKLE_MARK`; parchment (and card) and `seal-watermark.png` stay flagged.
- `docs/torenthia/image-inventory.json` and `IMAGE-INVENTORY.md`: regenerated after `npm run check:sites`, so deployment columns are filled. Now 106 files, including the nine justice portraits and `Supreme-Court-Bench.png`.
- `docs/torenthia/agents/image-agent/README.md`: open points 3 and 7 updated; new point 9 on the Supreme Court.
- Already done in PR #458 and checked again: `_data/worldRegistry.json`, `KNOWN-NAMES.md`, `STORY-BIBLE.md`, `02-characters.md`.

## Results and verification
- `npm run check:sites` passed (exit 0) before the inventory run. `test:assets` result in the PR.

## Decisions and lessons
- `IMAGE-INVENTORY-AUDIT-20261129.md` and the 2026-11-22 census are dated records and were left unchanged.
- The picture list (FR-token-setup-and-picture-list.md) lives outside the repo; an updated copy was given to the editor separately.

## Open follow-ups
- `seal-watermark.png` is deployed and still has the sparkle; the parchment too (held).
- No page uses the justice portraits yet.

## Preservation and branch disposition
- Branch name dependencies: not checked.
- **Branch disposition:** pending; deleted by rolling cleanup after merge per policy.
