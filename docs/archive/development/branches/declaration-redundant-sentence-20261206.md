# Branch history — claude/project-thread-6b71i8 (trim the war-power additions)

**Original branch:** `claude/project-thread-6b71i8` (restarted from `main` after PR #490 merged)  
**PR:** see the PR that adds this note  
**Status:** proposed; held for the editor's approval of each cut

## Purpose
The editor asked on 2026-12-06 to cut "Operations against any other adversary or for any other purpose require their own authorization." from §14.2.a(2), then to check the new war-power additions (§2.2, §14.1, §14.2, §14.2.a) for similar unnecessary language and to keep the document's language conventions (for example "statute" rather than "law").

## Changes and artifacts
- `constitution_data.json`: ten cuts and term changes, listed old → new in `docs/WORKING-CONSTITUTIONAL-AMENDMENTS.md` amendment 9. Derivatives regenerated with the individual sync scripts; main's previous pair preserved as `Constitution-261206-03.*`.
- `annotations.json`: §2.2 and §14.2.a text adjusted to the new wording; §2.2, §2.3, §14.1, §14.2, §14.2.a, §14.4, §14.5 and §19.3.a re-hashed (178 fresh).
- `scenario-the-declared-war.html` beat titles and closing note; `api/_navigator-topics.js` ("legislative authorization").
- PDF regenerated; `constitutional-history.html` (`declaration-redundant-sentence-261206`).

## Decisions and lessons
- Convention check: the Constitution says "by statute" 83 times and "by law" 10 times, and distinguishes statutes from chamber resolutions, so "by statute" stays in "The Legislature may by statute declare war" (as in §3.11, §8.1 and §15.10) rather than being dropped.
- Article XIV's older text ("a law authorizing military operations", "authorized by law", §14.5's "authorization by law") predates these additions and was left alone.
- The derogation/conscription/terms/elections sentence was a judgment call: (3) already confines a declaration to military operations against the named adversary.

## Preservation and branch disposition
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
