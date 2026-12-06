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
- Rejected: only broadening §14.2; a declaration shielded from referendum; reusing the §14.3 number.

## Stress test (editor asked for it before merge, 2026-12-06)
The draft was tested against the design principles (`docs/CONSTITUTIONAL-DESIGN-PRINCIPLES.md`). Three drafting fixes were applied in this PR:
- **(3) blocked home-soil fighting.** "Confers no authority within the Republic" would have barred fighting the named adversary on the Republic's own territory under the declaration. It now reads "no authority over persons, property, or institutions within the Republic beyond the conduct of military operations against the named adversary", and the list says "does not itself".
- **Conflict with §14.2.** §14.2 requires an authorizing law to establish purposes and scope. (1) now says those are the declared purpose and the named adversary (a conflict between two provisions, which statute cannot fix).
- **Open-ended adversary (Bad-Faith Test).** "A named state or organized armed force" could be satisfied by a class ("any group that…"). It now requires a "specifically identified" force, and a declaration naming no specific adversary is void, as §14.1 voids an authorization stating no purpose.
Accepted as designed, not changed: a Senate simple majority of members voting can end a war (same as §2.2 alert posture); legislative deadlock ends a war at lapse (the default is peace); the Legat Consul can end a declaration alone; the Legat Consul's §2.3.a veto cannot block the Senate's termination vote, which is a resolution, not a bill; each renewal reopens the §13.1 window.

## Scenario test
- `scenario-the-declared-war.html` (dual executive, order 67, Year 21): an occupied valley, a declaration, deep strikes and a blockade with no new votes, a neutral country's camps refused as a different adversary, internment by nationality refused (§14.2.a(3), §1.16.a), a failed Senate termination, renewal after an Assembly election with a narrowed scope, a referendum petition that fails Phase One, and an end by the Legat Consul's determination with §2.2 surviving. Added to `_data/scenarioBridges.json` and `api/navigator.js`.
- One open question it raised: whether a separate force fighting under the adversary's command is part of "its armed forces". Left to judgment and the courts; the editor may want wording.

## Open follow-ups
- Editor decision on the co-belligerent question above.

## Preservation and branch disposition
- Results live on `main` once merged.
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
