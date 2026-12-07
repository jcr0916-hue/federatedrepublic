# Branch history — claude/project-thread-6b71i8 (declaration of war states its own purpose)

**Original branch:** `claude/project-thread-6b71i8` (restarted from `main` after PR #489 merged)  
**PR:** see the PR that adds this note  
**Head commit at handoff:** see the PR  
**Status:** proposed

## Purpose
On 2026-12-06 the editor chose "Own justification, with a floor". A declaration of war under §14.2.a may state its own purpose, outside §14.1, but it may never annex territory or install a government in another state. The Declared War is reworked so Ostrel's islands are defended directly.

## Changes and artifacts
- `constitution_data.json`: §14.2.a(1) and (2), §14.1, §2.2 (see working amendment 8). Derivatives regenerated, and main's previous pair preserved as `Constitution-261206-02.*`.
- `annotations.json`: §2.2, §14.1 and §14.2.a edited; §2.3, §14.2, §14.4, §14.5 and §19.3.a re-hashed after a check. Status: 178 fresh.
- PDF, `quicksheet-article-2.html` and its PDF, `diagrams.html`, `api/_navigator-topics.js`, `constitutional-history.html` (`declaration-own-purpose-261206`), `docs/WORKING-CONSTITUTIONAL-AMENDMENTS.md` (amendment 8).
- `scenario-the-declared-war.html`: the declaration now states Ostrel's defence directly. A new Month 6 beat tests the floor (a Teskaran opposition council refused, and an Assembly move to keep Skerry refused). The finding is rewritten. Bridge summary updated.

## Results and verification
- `npm run build`, `check-constitution-pdf` via the PDF build, and `npm run world:publish-check` passed locally. Annotations: 178 fresh.

## Decisions and lessons
- Stress test: §2.2 tied every non-defensive operation to §14.1, a conflict that is now fixed. Treaties stay within §14.1 on purpose.
- Accepted risks reported to the editor: resource seizure or long occupation short of annexation; vague stated purposes; restoring a friend's own government is not "installing". Coerced incorporation is caught by §15.6(3).
- Rejected: no floor; keeping the §14.1 tie.

## Open follow-ups
- Editor may want to add resource seizure or post-war occupation to the floor.
- Still open from PR #489: whether a separate force fighting under the adversary's command is part of "its armed forces".

## Preservation and branch disposition
- Results live on `main` once merged.
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
