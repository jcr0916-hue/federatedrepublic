# Branch history — claude/project-thread-ess6ic (scenario review fixes and test conditions)

**Original branch:** `claude/project-thread-ess6ic`  
**PR:** not yet opened at time of writing; see the PR that adds this note  
**Head commit at handoff:** pending  
**Status:** proposed

## Purpose
Act on the 2026-12-02 review of all 55 scenarios ([Scenario library review](https://claude.ai/artifact/PziZpNnaDkzc4qrSxvQBvn)). The editor decided that scenarios are independent constitutional tests in one fictional test country with fixed starting conditions, shown up front on the library page. This branch fixes the clear errors the review found and moves every scenario onto those conditions.

## Changes and artifacts
- `_data/scenarioConditions.json`: the base test conditions (20 States, 4 Territories, about 60 million people, 500-seat Assembly, 40-seat Senate, year counted from ratification) and the rules for scenarios.
- `scenarios.html`: new "Test conditions" section (`#test-conditions`).
- `_includes/scenario-conditions.njk` and `site.css`: a one-line conditions note under the provision chips on every scenario. First Twelve Years and Winning Bid are labelled Torenthia history instead.
- Numbers moved onto the base: The Vote, First Nomination, The Holdout, The Objection, The Second Path, The Cause, The Referendum, The Restoration, The Waiver, The Organized Third, Alliance Clause, Ordinary.
- Clear errors fixed: Ordinary (2:15 PM, EM, legacy terms, dead "American Republic" cards), Three Recusals (§7.11 cite, §7.10(4) for a spouse's holding), Rate (§12.1.a), Sixty Percent (no turnout rule), Referendum (one two-thirds figure), Cause (vote count, JM, renamed justice away from canon Mira Venn), Alliance Clause (elapsed time, vote), Organized Third (Civic Consul notice), Direction (Assembly-elected Civic Consul), Harder Ballot (LM notice replaced by the §11.2 sentence, election timing), Prior Claim (editorial leak, §15.2(7)), Return (fictional places, Civic Consul certification), Map (court, contiguity wording), Finality Act (description, §6.1 and §6.2(2)), Second Path and Severed Clause (§13.1(7) and §17.4 wording), Second Declaration (§2.5(4) ground, reviewing court, removed-rule leftovers, "sex"), Founding Choice (§15.7 route), Unremovable (asylum denied so §6.3.a does the work), Graduation (rule now bites; §5.1.a), Redaction (single §10.2 petition, page counts), Classification (§9.5 basis), Order (§1.18, §1.3), Petition, Twenty-Four Hours, Void Exception (why 90 days extinguishes habeas), Waiver (Year 9 prior election), Citizen order number, minor typos.
- `_data/scenarioBridges.json`: matching provision and summary updates; duplicate provision entries removed.
- `docs/torenthia/STORY-BIBLE.md`: geography rules now say the test scenarios use the test conditions, not Torenthia numbers.

## Results and verification
- `npm run build`, `npm run test:scenarios`, `npm run check:scenarios`, `npm run check:discovery`, cross-links and site-search tests, `check-consistency.py`, `check-constitutional-site.py` and `check-release-compatibility.py` all passed locally.
- Visual check of the library section and a scenario header at 1280px and 390px; no horizontal scroll.

## Decisions and lessons
- Base holds only starting values; each scenario sets its year and may change a figure only when that change is what it tests.
- Names may differ between scenarios; only Torenthia canon names were removed (Caldenmere in The Second Renewal, Western Sea in The Referendum, Mara Venn in The Cause).
- Not done here: reworks (Stalemate, Objection's balance regime, Critical Finding, Automatic Floor, Audit, Sponsoring State), merges, and new scenarios. Those are later PRs in the review's plan.

## Open follow-ups
- §9.3 question for the editor: does a Monitor appointed after a scheduled term expires serve a full term or the rest of the old one (Deadlock, Long Count)?
- Scenario checker still does not validate the second endpoint of a § range.

## Preservation and branch disposition
- All results are in this PR's files on `main` once merged.
- Branch name dependencies: not checked at time of writing.
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge.
