# Branch history — claude/project-thread-ffuh7c

**Original branch:** `claude/project-thread-ffuh7c`  
**PR:** see the PR that adds this note  
**Head commit at handoff:** pending  
**Status:** proposed

## Purpose
Give the seven Supreme Court justices who had surnames only a first name and pronouns (editor approval, 2026-12-01, using the genders the picture agent assigned), and add the new justice portraits and the sparkle-free cleans of five existing portraits.

## Changes and artifacts
- `_data/worldRegistry.json`: Desmond Careth (he), Thea Norven (she), Matthis Aldren (he), Sabine Corse (she), Rafe Halvath (he), Noor Imen (she), Idris Mevra (he); surname kept as alias; registry ids renamed to the full-name slug. Pronouns locked for all nine justices (Vrentis she, Doran he).
- `docs/torenthia/STORY-BIBLE.md`: Supreme Court section updated; the "do not invent first names" line removed.
- `docs/torenthia/KNOWN-NAMES.md`: regenerated with `npm run world:names -- --write`.
- `docs/torenthia/agents/image-agent/02-characters.md`: the "no portraits" line replaced with a bench section and a prompt block per justice.
- `images/`: new `Ola-Vrentis.png`, `Pael-Doran.png`, `Desmond-Careth.png`, `Thea-Norven.png`, `Matthis-Aldren.png`, `Sabine-Corse.png`, `Rafe-Halvath.png`, `Noor-Imen.png`, `Idris-Mevra.png` (resized 1254 to 1024), `Supreme-Court-Bench.png` (1536x1024). Replaced with sparkle-free versions: `Petra-Vend.png`, `Dessa-Orin.png`, `Corwin-Hale.png`, `Maren-Sollis.png`, `Yelka-Sarn.png` (same dimensions).

## Results and verification
- `test:world-registry`, `check:world-registry`, `test:world-names`, `test:assets`, `test:optimize-images` pass. Full publish check not run.
- Corners of every new or replaced image inspected for the sparkle mark; none seen.

## Decisions and lessons
- Names were checked against every capitalized word in published records and the registry for exact or one-letter collisions (rejected: Joram/Joran, Lucan exists, Anselm/Ansel, Teodor exists).
- Published pages keep surname-only "Justice Careth" usage; no page text changed.
- `docs/torenthia/image-inventory.json` not regenerated: it needs a site build first.

## Open follow-ups
- No page uses the new portraits yet. `seal-watermark.png` still carries the sparkle (no clean supplied).
- None for Yelka Sarn: the real clothing-brand label on the jacket pocket was painted out (corduroy patched from the same pocket, lighting matched) at the editor's request. The editor is updating the picture agent's instructions to avoid brand marks.

## Preservation and branch disposition
- Branch name dependencies: not checked.
- **Branch disposition:** pending; deleted by rolling cleanup after merge per policy.
