# Branch history — claude/project-thread-ess6ic (new scenario: The Decapitation)

**Original branch:** `claude/project-thread-ess6ic` (restarted from `main` after PR #469 merged)  
**PR:** see the PR that adds this note  
**Head commit at handoff:** see the PR  
**Status:** proposed

## Purpose
First of the six new scenarios proposed by the 2026-12-02 scenario review and approved by the editor on 2026-12-03. It covers the State Emergency Council (§2.9.a), continuity emergencies (§2.11) and reversion to the States (§15.7.a), which had no scenario.

## Changes and artifacts
- `scenario-decapitation.html`: new scenario, category Rights and emergency architecture, order 50. Uses the standard test conditions (500-seat Assembly, 40-seat Senate, 20 States, 4 Territories).
- `_data/scenarioBridges.json`: summary, provisions and links for the new page.
- `api/navigator.js`: navigator entry and keywords.

## Results and verification
- `npm run build`, `python3 scripts/check-scenarios.py` (56 scenarios), `npm run test:scenarios`, `npm run check:discovery` and `npm run world:publish-check` passed locally.
- Visual check at 1280px and 390px; no horizontal scroll.

## Decisions and lessons
- The trigger is shown as practical: the Legat Consul's office passes to the senior surviving senator at once, but she cannot be found, so its essential authority cannot be exercised.
- "First reachable" is shown not to hand command back when an earlier State head reappears; only the Council moves the Designee.
- Assembly thresholds count from full seated membership, so the surviving 162 members can meet and elect a Civic Consul without emergency rules.
- Names (Brannock, Lindqvist, Achterberg, Mabry, Delacourt, Ferreira, Okonjo; States Ardley, Coldbrook, Harrowgate) were checked against the repository and avoid Torenthia canon. Scenario names are not tracked in the Torenthia name lists, which cover canon only.

## Open follow-ups
- The other five new scenarios, the reworks and the merges from the review follow in later PRs.

## Preservation and branch disposition
- Results live on `main` once merged.
- Branch name dependencies: not checked at time of writing.
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
