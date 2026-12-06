# Branch history — claude/project-thread-6b71i8 (declaration of war, §14.2.a)

**Original branch:** `claude/project-thread-6b71i8` (restarted from `main` after PR #488 merged)  
**PR:** see the PR that adds this note  
**Head commit at handoff:** see the PR  
**Status:** proposed

## Purpose
After the Unpopular War scenario (PR #488), the editor asked whether the Constitution needs a general declaration of war for long-term operations. He wanted more freedom of action, perhaps with a Senate majority able to end it. On 2026-12-06 he chose "Declared war, Senate can end it" from three options.

## Changes and artifacts
- `constitution_data.json`: new §14.2.a (Declaration of War). §14.2's expansion sentence gains an exception for §14.2.a. Derived files were regenerated with `npm run sync`, and the previous pair was preserved as `docs/archive/constitution/Constitution-261206-01.*`.
- `annotations.json`: §14.2 edited; §14.2.a written by hand and flagged `edited`; §12.2, §14.1, §14.4 and §14.5 went stale only through their context packets, were checked, and were re-hashed. Status: 178 fresh.
- `scripts/annotator.test.cjs`: provision count 177 → 178.
- `pdf/constitution-current.pdf`, `quicksheet-article-2.html` and its PDF, `diagrams.html` (military flow), `api/_navigator-topics.js` (military topic answer, sections and keywords).
- `constitutional-history.html`: entry `declaration-of-war-261206`. `docs/WORKING-CONSTITUTIONAL-AMENDMENTS.md`: working amendment 7.

## Results and verification
- `npm run sync`, `npm run build`, `check-constitution-pdf.py` (178 provisions) and `npm run world:publish-check` passed locally. Annotations: 178 fresh.

## Decisions and lessons
- §14.2.a, not §14.3: §14.3 was used twice in earlier editions (Military Intelligence Operations, later the Transition and Reconstruction Plan), so the number was not reused.
- Ordinary-law threshold. The safeguards are the easy exits instead: a Senate simple majority (matching §2.2's alert-posture vote), a two-year lapse with renewals of no more than two years, repeal by law or §13.1 referendum, and a Legat Consul determination that hostilities have ended.
- The declaration unlocks nothing at home (subsection (3)).
- Rejected: only broadening §14.2; a declaration shielded from referendum.

## Open follow-ups
- No scenario yet exercises §14.2.a. It could be a future scenario or a later turn in an existing one.

## Preservation and branch disposition
- Results live on `main` once merged.
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
