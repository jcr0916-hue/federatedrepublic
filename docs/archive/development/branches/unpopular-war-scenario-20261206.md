# Branch history — claude/project-thread-6b71i8 (The Unpopular War scenario)

**Original branch:** `claude/project-thread-6b71i8`  
**PR:** see the PR that adds this note  
**Head commit at handoff:** see the PR  
**Status:** proposed

## Purpose
The editor asked for a scenario he felt was missing: the Republic goes into a war that may be justified but is unpopular or poorly understood, and the Legat Consul uses the powers it can exercise alone. The scenario tests how the rest of the system responds.

## Changes and artifacts
- `scenario-the-unpopular-war.html` (dual executive, order 65, Year 13): the Legat Consul strikes armed, targeted missile launchers across a strait under §2.2 on classified intelligence. It follows the notice and timeline/budget duties (§2.2), a refused request to surveil antiwar organisers (§2.3), a failed Senate alert-posture vote after a closed briefing (§2.2), a declassified summary and a court-ordered partial release (§10.2), a reservist's expedited challenge that decides imminence and declines policy (§4.5(2), (4), (6)), an authorizing law and appropriation for the follow-on interdiction campaign (§§14.1, 14.2), a State's successful Supreme Court challenge to a State-forces call-up for that campaign (§14.5, §4.5(5)), a Senate recall referral that fails (§2.13), and an optional referendum that repeals the authorizing Act (§13.1). After that, withdrawal follows (§14.2) and a later strike on fresh imminent launchers is still lawful under §2.2.
- `_data/scenarioBridges.json`: summary, provisions and links for the new page.
- `api/navigator.js`: navigator entry and keywords.
- Uses the standard test conditions (500-seat Assembly: majority 251; 40-seat Senate: majority 21; 20 States and 4 Territories). Names were checked against the repository and avoid Torenthia canon.

## Results and verification
- `npm run test:scenarios`, `npm run build`, `python3 scripts/check-scenarios.py` (60 scenarios), `npm run check:discovery`, `scripts/check-constitutional-site.py` and `scripts/check-consistency.py` passed locally. The full `world:publish-check` was not run.
- Visual check at 1280px and 390px. The page's 390px horizontal overflow comes from hidden glossary pop-ups and the related rail, and The Recall has the same overflow, so it predates this page.

## Decisions and lessons
- The scenario keeps the existing military scenarios' reading: §2.2 covers immediate defence only; a sustained campaign needs a law (as in The Changed Mission); the Senate's alert-posture vote is a simple majority of senators voting (§3.7).
- Optional referendum can repeal an authorizing law and its appropriation, but cannot touch the constitutional §2.2 authority.
- Finding raised for the editor, not changed here: the Senate's alert-posture power has no express right to the evidence. §14.2's reporting duties cover only operations authorized by law, and §2.3 briefings are by agreement.

## Open follow-ups
- Editor decision pending on whether §2.2 should carry a Senate reporting duty.

## Preservation and branch disposition
- Results live on `main` once merged.
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
