# Branch history — claude/project-thread-ess6ic (six new scenarios from the scenario review)

**Original branch:** `claude/project-thread-ess6ic` (restarted from `main` after PR #469 merged)  
**PR:** see the PR that adds this note  
**Head commit at handoff:** see the PR  
**Status:** proposed

## Purpose
The six new scenarios proposed by the 2026-12-02 scenario review and approved by the editor on 2026-12-03. Together they cover the State Emergency Council (§2.9.a), continuity emergencies (§2.11), reversion to the States (§15.7.a), Legat Consul recall and removal (§2.13), the security-domain veto (§2.3.a), cross-domain assistance and leads (§2.14.a, §2.14.b) election postponement (§7.2.a), conduct lawful in another State and judgment recognition (§1.14.a, §4.6), and criminal process (§1.11–§1.13), none of which had a scenario.

## Changes and artifacts
- `scenario-decapitation.html`: new scenario, category Rights and emergency architecture, order 50. Uses the standard test conditions (500-seat Assembly, 40-seat Senate, 20 States, 4 Territories).
- `scenario-the-recall.html` (dual executive, order 90): a lawful but unpopular base closure; the Senate refers recall; 63.4% approve but participation is 51.8%, so the recall fails; legislative removal for "abuse of office" then fails in the Senate.
- `scenario-the-other-veto.html` (dual executive, order 75): the Legat Consul vetoes an intelligence pre-clearance bill; EM domain assessment; the Senate override fails and the bill lapses; the next session repasses it without a veto; the Supreme Court voids the pre-clearance part.
- `scenario-the-flood.html` (dual executive, order 55): domestic emergency, cross-domain assistance and its limit on coercion, an operational lead, postponement of the election only in the flooded States, and the Assembly ending the declaration.
- `scenario-lawful-at-home.html` (States and Territories, order 45): a neighbour State's prosecutions over lawful out-of-State treatment, a guide, and a clinic fail under §1.14.a; an out-of-State judgment is recognized under §4.6; possession at home succeeds, and the federal prosecution of the same trip runs concurrently under §1.14.
- `scenario-the-sealed-trial.html` (Rights and emergency architecture, order 60): a national-security trial with minimal closure under §1.12, secret evidence refused under §1.11, a retroactive count dismissed under §1.13, acquittal on espionage and conviction for retention, and a sealing review.
- `_data/scenarioBridges.json`: summary, provisions and links for each new page.
- `api/navigator.js`: navigator entries and keywords.

## Results and verification
- `npm run build`, `python3 scripts/check-scenarios.py` (61 scenarios), `npm run test:scenarios`, `npm run check:discovery` and `npm run world:publish-check` passed locally.
- Visual check of all six pages at 1280px and 390px; no horizontal scroll.

## Decisions and lessons
- The trigger is shown as practical: the Legat Consul's office passes to the senior surviving senator at once, but she cannot be found, so its essential authority cannot be exercised.
- "First reachable" is shown not to hand command back when an earlier State head reappears; only the Council moves the Designee.
- Assembly thresholds count from full seated membership, so the surviving 162 members can meet and elect a Civic Consul without emergency rules.
- The Recall shows the cost of the 55% participation floor (a stay-home campaign defeats a 63% majority) and that recall reaches the person, not the decision.
- The Other Veto treats a "session" as running from one Assembly election to the next, set by statute in the story; the Constitution does not define it.
- The Flood has the Legislature postpone only the flooded States' contests under §7.2.a, reading each affected contest as "a federal election".
- Names in all six scenarios were checked against the repository and avoid Torenthia canon. Scenario names are not tracked in the Torenthia name lists, which cover canon only.

## Open follow-ups
- The reworks and merges from the review follow in a later PR.

## Preservation and branch disposition
- Results live on `main` once merged.
- Branch name dependencies: not checked at time of writing.
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
