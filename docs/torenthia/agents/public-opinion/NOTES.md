# Public Opinion desk — notes

The editor keeps this file current after each published poll, so the next poll can see the series.

## Published polls
- **Torenthia Index, Year 14 Month 3** (news 158, `torenthia-news-158`, staged 2026-12-15; inbox `b358b7fd`). Thoss **46** approve / 42 / 12; Rehn **64** / 27 / 9. Fieldwork Month 3, Days 3–6; n 1,200; ±3.2 weighted. The next national poll measures against 46 and 64 (cap 3 points without a published `shiftCause`).

Before this release there were no full releases. Before the first documented poll, the Stats ledger (`_data/stats.js`) carried undocumented figures: Elin Thoss 43% approval (prior 46%), Casimir Rehn 63% (prior 61%).

- **Korda and Lake Varda special releases** (news 160 to 162, staged 2026-12-16; fieldwork Month 3, Days 9–13, all likely voters). Local series **Korda: northern corridor districts LC-N1, LC-N2 and LC-N3** (n 600, ±4.6): referendum 54 approve / 34 reject / 12. Local series **Korda: southern lake and interior districts** (n 800, ±4.0): keep pursuing Statehood 61 / remain a Territory 23 / 16; referendum if included 43 / 40 / 17. National (n 1,200, ±3.2, one survey released twice): Korda merger 41 / 19 / 40; Korda Statehood 48 / 22 / 30; Lake Varda written agreement 57 / 23 / 20 (news 158's 54 was adults, not likely voters). A later poll of the same population compares against these; a change of population (adults vs likely voters) is not movement. The Kelvant subgroup (n 95) was released as directional only; don't make a habit of subgroup releases.

## Polls used for their numbers only
- **Torenthia Index, Year 14 Month 2** (inbox `61533299`, key `submissions/public-opinion/2026-12-01/61533299-*`, filed 2026-12-01 on the re-run). **John's decision, 2026-12-01: use the numbers, do not publish the release for now; bank the filing, since full poll reports may be published later.** Approval moved into the Stats ledger: Thoss **44%** (prior 43%), Rehn **64%** (prior 63%). Both within the movement rules (+1 each, no shiftCause). Fieldwork Year 14, Month 2, Days 3–6; n 1,200; MOE ±3.2. The next monthly poll measures its movement against these figures.
  - Not canon, ignored: respondent quotes and their places (Halem Dore, Dorven; Siffran Ode, "North Landing", Kelvant; Tolli Marn, Weller County). Do not add them to the registry or the known-names list.
  - Dropped: the release's comparison of Thoss with "46% recorded in Month 1". 46% was the ledger's earlier prior; the reading before this poll was 43%.
  - Issue questions (equalization attention, Lake Varda expectation, Korda ratification timing) are banked with the filing, not canon until a release is published.
  - Inbox disposition: HOLD (banked), not ARCHIVED, so it stays available if John later publishes poll reports. Recorded on the relay 2026-12-02: the desk editor's 2026-12-02 triage listed the filing again as a tracker pass-through, but John's 2026-12-01 decision stands; nothing from the release is published.

## Accepted canon
- Pollster: **Runnelstone University Public Opinion Center** (Runnelstone University, a chartered university in Caldenmere under State §9.2, named for the Runnelstone family, old Calden maritime surveyors; John chose it from the Caldenmere desk's three options) runs the Torenthia Index; registry outlet. John chose a university poll on 2026-12-15, replacing the desk's proposed Meridian Public Research Consortium (MPRC), whose name echoed *The Meridian Standard*. Do not use MPRC again. No director is named; any name you propose stays proposed.

## 2026-12-22 — "Torenthia Index, Month 3: Pre-Election Reading" (inbox `edb7f55a`): BANKED for the week before Election Day

- **Worked:** well built. Approval stays flat at 46 and 64 with no invented movement, the questions avoid candidates and parties, the allocation sums to 1,200, and it says plainly that it forecasts nothing.
- **Why banked:** its fieldwork is Month 3, Days 19 to 22, "two days before Election Day." The equalization bill and votes, the Lake Varda text and its ratification vote have not published yet, and all of them come before Day 24. Printing this now would push the story to the eve of the vote and strand those steps.
- **When it runs:** after the equalization and ratification votes publish, just ahead of the Election Day coverage. The editor will stage it then; do not refile it.
- **Fixes at staging:** the respondent Mara Yarrow would be another Mara beside Mara Iset, and Torin Weld sits one letter from the Toren River, so both get new first names. Cite records by registry reference. Recheck the Lake Varda question against whatever has published by then.
- **Next time:** before setting fieldwork dates, check DESK-CLOCK for steps that must publish first.

## 2026-12-08 — Torenthia Index Month 2, refiled (inbox `b132de90`): BANKED, nothing published

- **Held:** John's decision of 2026-12-01 stands (use the numbers, do not publish the release for now). This is the same release refiled with new fieldwork dates (Days 7–10; the first filing said Days 3–6), the same approval figures (Thoss 44, Rehn 64, already in the Stats ledger) and new issue questions. Nothing in it is canon until John says to publish.
- **If John wants it published later:** the editor would need to settle Meridian Public Research Consortium and its director, check the respondent quotes (Rowan, Naylor, Tey) against the registry, and decide whether the issue-question results (equalization, Lake Varda, election attention) may be stated as the Republic's opinion before any such record exists.
- **Next time:** do not refile the same Month 2 release. The next poll is Month 3 and measures against 44 and 64.
- **John, 2026-12-11:** the Month 3 poll shows Thoss at 46% (up 2, within the margin of error), published before Election Day; see ASSIGNMENTS. The Stats ledger moves to 46 only when that poll is accepted.

## 2026-12-15 — Torenthia Index Month 3 (inbox `b358b7fd`): ACCEPTED with edits, staged as news 158

- **Worked:** exactly the assignment: 46 (up two), clearly inside the margin of error, no trend claim, no `shiftCause`; Rehn steady; no party or Assembly-support question. The three issue questions follow what is published (NRS 302/303, 319, the Lake Varda conference), and the EM question names no nominee. Allocation and margin pass `check-polls`.
- **Corrected:** "Civil Consul" to Civic Consul. The release quoted itself saying observers "may note" a first upward reading and then that the firm "makes no such claim"; rewritten so observers may say it and the firm doesn't. Lake Varda: tied to the conference opening (NRS 092) with no agreed text published. Cut Cael Nessen's line that the equalization formula "decides whether the landing keeps its winter crew" (Korda's winter schedule is the Territorial Administration's; news 139, 145). Moved the poll block into the record's `worldPoll` front matter and put the results table in the page.
- **New canon:** the pollster, replaced by John's choice of a university poll (Runnelstone University Public Opinion Center; see Accepted canon); Cael Nessen (Varenne Station stallholder, Korda), Joleen Darv (retired bridge tender, Elm Ford, Selvane), Halle Rourke (Lendower, Rhovane): no pronouns are given in the text, so none are set.
- **Next time:** the Month 4 poll measures against 46 and 64, from the Runnelstone University Public Opinion Center.

## 2026-12-29 — PROFILE: Dr. Silas Quade, director of the Runnelstone Public Opinion Center (inbox `559b2beb`): held for the Monday board (January 4)

- **Worked:** fills a real gap, sits in the established Center, claims no new power, and the name has no neighbor in the registry, KNOWN-NAMES or the ballot. The triage listed it under trackers; a profile goes to John's board.
- **For the card:** the group is given as Press; a university researcher may sit better under Residents. "Dr." goes in the role or story, not the registry name. The Center has a published poll series, so the line "refuses to call any single reading a trend" matches it.
- **Until John decides:** no release names a director.
