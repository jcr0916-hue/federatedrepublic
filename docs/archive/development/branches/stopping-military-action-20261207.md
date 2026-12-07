# Branch handoff: stopping military action (working amendment 30)

- **Branch:** `claude/project-thread-ne57wj`
- **Purpose:** make stopping military action scale with how it began, at the editor's direction (7 December 2026).

## Shipped in this branch (pending editor approval)
- §14.2: the Senate may terminate a statute authorizing military operations by absolute majority of the full seated Senate (except as §14.2.a provides).
- §14.2.a(4): a declaration ends early by a resolution of both chambers (absolute majority of each full seated membership), not subject to veto; the Senate-majority termination is removed.
- §14.2.a(5), new: Senate majority places operations under a declaration in a defense posture (protection of territory, citizens and treaty allies) until the resolution ending it is adopted or fails.
- Trackers: constitution_data.json and generated text (current md, quickref, annotated page, search index, archive pair 261207-04, PDF); annotations for §14.2 and §14.2.a rewritten and seven packet hashes refreshed; Constitutional History entry `stopping-military-action-261207`; working amendment 30; diagrams page; The Declared War scenario (Month 11 now a defense posture and a vote of both chambers) and its library summary.

## Decisions and rejected approaches
See working amendment 30. Rejected: higher threshold to declare war; two-year sunset on authorizations; naming the adversary in authorizations; "cannot substitute for war" wording; ending a war by statute (vetoable). 2/3 of the full Senate for authorizations was floated; absolute majority drafted, editor to confirm.

## Tests
`check-scenarios.py`, `npm run test:scenarios`, `check-consistency.py`, `check-constitutional-site.py`, `check-constitution-pdf.py`, annotations status (178 fresh, no quality-gate failures): all passed.

## Branch disposition
Pending: delete by the rolling cleanup after merge.
