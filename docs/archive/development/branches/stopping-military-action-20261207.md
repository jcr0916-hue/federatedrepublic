# Branch handoff: stopping military action (working amendment 30)

- **Branch:** `claude/project-thread-ne57wj`
- **Purpose:** make stopping military action scale with how it began, at the editor's direction (7 December 2026).

## Shipped in this branch (editor approved 7 December 2026 once the three tests passed)
- §14.2: the Senate may terminate a statute authorizing military operations by absolute majority of the full seated Senate (except as §14.2.a provides).
- §14.2.a(4): a declaration ends early by a resolution of both chambers (absolute majority of each full seated membership), not subject to veto; the Senate-majority termination is removed.
- Trackers: constitution_data.json and generated text (current md, quickref, annotated page, search index, archive pair 261207-04, PDF); annotations for §14.2 and §14.2.a rewritten and seven packet hashes refreshed; Constitutional History entry `stopping-military-action-261207`; working amendment 30; diagrams page; The Declared War scenario (Month 11 now a vote of both chambers) and its library summary; Article II quick sheet and PDF.

## Decisions and rejected approaches
See working amendment 30. Rejected: a Senate defense-posture vote (drafted, then dropped); higher threshold to declare war; two-year sunset on authorizations; naming the adversary in authorizations; "cannot substitute for war" wording; ending a war by statute (vetoable). 2/3 of the full Senate for authorizations was floated; absolute majority drafted, editor to confirm.

## Tests
`check-scenarios.py`, `npm run test:scenarios`, `check-consistency.py`, `check-constitutional-site.py`, `check-constitution-pdf.py`, annotations status (178 fresh, no quality-gate failures): all passed. Three scenario-style tests (Legat Consul action, authorization, war) against the test-conditions sheet passed; recorded in working amendment 30.

## Branch disposition
Pending: delete by the rolling cleanup after merge.
