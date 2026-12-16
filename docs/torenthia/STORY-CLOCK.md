# Story clock

The Central Editor owns this page. It puts every storyline's in-world due date and the real-world calendar in one place, so John does not have to track them. `STORY-STATUS.md` and the structured dashboard in `_data/worldClocks.json` remain the source for published facts; this page adds sequencing and decisions. Everything marked **proposed** is a plan, not canon. A step has happened only when a published record says so.

**Updated:** December 11, 2026, M01 to M03 published (frontier Year 14, Month 3 · nrsSeq through 309); M04 staged as NRS 319 (PR #541).

## Frame

- **Fictional date:** Year 14, Month 3 once NRS 302 (the Elections Panel's first formal notice) merges; Year 14, Month 2 until then. It moves only when a published record moves it.
- **Real-world target (internal):** results and certification publish by **January 22, 2027**. **Early February (February 5, 2027) is John's hard limit** (decided December 4, 2026); after it the newsroom moves on to other storylines. The in-world election vote is planned for Year 14, Month 3. The election tracker runs through February 28, 2027.
- **Pace:** Month 2 has run since October 27, about five and a half real weeks, against a plan of about three. Month 3 opens with the Elections Panel's formal notice (milestone M02, December 11) and runs to the vote; the dated milestones below set the tempo, and the daily pacing check reports against them.
- **Who keeps pace:** the coordinator owns pacing for John (hitting the milestones with the right stories at the right tempo). The desks write, the Central Editor edits and publishes, and the Story Clock desk advises on Fridays.
- **Capacity:** at most five post-worthy items a day, ideally three. Routine records do not count.

## Milestones

The dated plan John approved on December 4, 2026. **Target:** results payoff 2027-01-22; hard limit 2027-02-05. "Publish by" is the real-world date by which a published record should meet the milestone. The owner desks file against a `MILESTONE Mxx` assignment in their `ASSIGNMENTS.md`, and a filing that carries one out names it in its title ("MILESTONE M02"); the desk editor never banks it. The Central Editor sets Status to `done: <record path>` when the record publishes (the path first, so the check can find the file). `npm run newsroom:pacing` prints the status, and the desk editor's daily triage opens with it. Desks never see these dates: `agents/DESK-CLOCK.md` carries only the in-world order.

| ID | Publish by | Milestone | Files | John decides | Status |
|---|---|---|---|---|---|
| M01 | 2026-12-09 | Joint Committee closes the source-table correction window (fiscal ladder step 1) | federal | Decided 2026-12-05: closes with the record itself, end of Month 2 | done: `torenthia/nrs/torenthia-nrs-272.html` (NRS 272, NRS-Y14-0184), published 2026-12-07 |
| M02 | 2026-12-11 | Elections Panel first formal notice: opens Month 3, sets Election Day, lists the contests, schedules the ballot-order lot | federal, election-tracker | Decided 2026-12-05: Election Day Month 3, Day 24; the Year 15 Senate class, Corindal's seat uncontested | done: `torenthia/nrs/torenthia-nrs-302.html` (NRS 302, NRS-Y14-0214), published 2026-12-09 (PR #526) |
| M03 | 2026-12-11 | Record stating Reya Solt's term end (close of the spring Year 14 electoral period) and that her successor's confirmation is on the spring ballot | monitors, federal | — (decided December 4; see below) | done: `torenthia/nrs/torenthia-nrs-303.html` (NRS 303, NRS-Y14-0215), published 2026-12-09 with NRS 302 (PR #526) |
| M04 | 2026-12-15 | Staff publish the comparable illustrations NRS 127 directed (fiscal ladder step 2) | federal, fiscal-tracker | — | done: `torenthia/nrs/torenthia-nrs-319.html` (NRS 319, NRS-Y14-0231), staged 2026-12-11 |
| M05 | 2026-12-18 | Ballot-order lot held and recorded | federal | Decided 2026-12-09: a recorded random draw (drawn; order held in the Federal desk assignment) | done: `torenthia/nrs/torenthia-nrs-325.html` (NRS 325, NRS-Y14-0237), staged 2026-12-14 |
| M06 | 2026-12-18 | Lake Varda conference session record or delegation working paper | federal | — | open |
| M07 | 2026-12-22 | Committee recommendation and markup (fiscal ladder step 3) | federal | Shape of the deal: the price, who loses ground, the funding envelope | open |
| M08 | 2026-12-30 | Speakers' joint Executive Monitor nomination, or a record that the lottery fallback has begun | federal | Decided 2026-12-09: a joint nomination of Edda Marsh, the compromise name (Federal ASSIGNMENTS, MILESTONE M08) | open |
| M09 | 2026-12-30 | Lake Varda text agreed ad referendum (or a recorded stall) | federal | Agree or stall (the plan says agree) | open |
| M10 | 2026-12-30 | Equalization bill introduced (fiscal ladder step 4) | federal | — | open |
| M11 | 2027-01-08 | Judicial Monitor disclosure findings on the Executive Monitor nominee | monitors | Decided 2026-12-09: no disqualifying interest; one item filed late and corrected by Marsh herself, noted as lawful (Monitors ASSIGNMENTS, MILESTONE M11) | open |
| M12 | 2027-01-13 | Assembly and Senate votes on equalization (fiscal ladder step 5) | federal | Vote margins | open |
| M13 | 2027-01-13 | Senate ratification vote on the Lake Varda text (two-thirds) | federal | Vote margin | open |
| M14 | 2027-01-20 | Election-day coverage | federal, election-tracker | — | open |
| M15 | 2027-01-22 | Results and certification | federal | — (John, 2026-12-16: the desks decide the results via M18 and M19; he learns them with everyone else) | open |
| M16 | 2026-12-19 | Reader ballot and voter guide for four featured places (Orath, Solara, Caldenmere, Selvane): each desk proposes its featured Assembly district, candidates with voter-guide entries and party leanings (Selvane also its Senate race); the Election Tracker proposes the Year 15 Senate class list | orath, solara, caldenmere, selvane, election-tracker | Approve the batch (districts, candidates, Senate class, and publishing the six party names for the guide's pop-ups) about Dec 20; nothing is canon before | open |
| M17 | 2026-12-23 | Elections Panel record prescribing the ballot form (NRS 302 left it open); the reader ballot and PDF copy it | federal | — | open |
| M18 | 2027-01-13 | Election reads: every State and Territory desk files turnout and how its voters lean, by contest and party, as inputs to the count | aldenmere, arvane, caldenmere, corindal, harren, kelvant, merath, norvane, orath, rhovane, selvane, varek, korda, morantine, solara, verdmont | — | open |
| M19 | 2027-01-15 | Seeded count run on the M18 reads (RCV rounds, §7.1 State plurality, Assembly by party): the desks' reads decide the results and the script only makes them add up. The Central Editor and the Story Clock desk check the totals against the Arcs table and the planned storylines (the one firm limit, John 2026-12-16: not an Assembly that would immediately vote to remove Thoss, i.e. no rival bloc ready to elect a successor with 251, §2.6; anything short of that is open, and her party need not win) and adjust only what contradicts a storyline | editor, story-clock | — (John, 2026-12-16: no review; bring him only a conflict with a storyline that the desks can't resolve) | open |

**Reader ballot and results pages (John, December 10, 2026):** for a few featured places only (Orath, Solara, Caldenmere, Selvane), a voter guide profiling the candidates with pop-ups that explain the parties, and a ballot a reader fills in and downloads as a keepsake ballot-return PDF (nothing stored), live January 4 to Election Day (M14), then a temporary results page with M15. The desks work out the results for their own domains from the resources already built; a seeded count makes the totals add up, and the totals are checked only against the planned storylines. John does not review the results; he learns them with everyone else (John, 2026-12-16) (M16 to M19). Plan: [Election ballot and results pages](https://claude.ai/artifact/3yph13NArjvfvCstWkWq8Y).

**Campaign stretch (January 4 to 17):** a candidate or contest piece every two to three days (Carrow, Mak, Vael, Sandris; Ostara, Dorven, Maddox in Caldenmere; the Selvane Senate seat), from the Election Tracker, Partisan Media and State desks. **Fallback:** if M02 slips more than a week, the vote moves to the week of January 25 and results to about January 29, which spends the buffer; there is no slack after that.

**Paused until results publish (M15):** State constitutional-test pitches, Corindal Industrial Partners (already held) and new Argent Ridge beats. The State desks' test-pitch rounds sit under `## Paused` in their ASSIGNMENTS.md; a run with no story worth filing may go to domain work instead (DOMAIN:, HISTORY: and PROFILE: filings, an option on any run), which goes to the idea board and never takes an editor slot (John, 2026-12-05). Korda runs every other week; its vote comes after the election.

## Arcs

Planned storylines beyond the election milestones (John, December 9, 2026): everything the newsroom means to do later, in one list, so no plan depends on anyone remembering it. A row is a plan, never canon. **Check by** is the real-world day by which the arc's next step should publish; if it hasn't, the Central Editor either moves the arc forward with an assignment or re-dates the row with a reason in the notes PR. `npm run newsroom:pacing` and the desk editor's daily triage list every arc past its check-by date or due within two weeks, and every `idea` row, below the election pacing. The Story Clock desk reviews the table each Friday, and the weekly ops review reports it to John.

**Status:** `open` (being worked), `parked` (quiet on purpose, still re-checked on its date), `idea` (John mentioned it and must say whether it is an arc), `dropped`, or `done: <record path>`. **Owner:** roster desk ids, or `editor` for the Central Editor. Whenever John states a plan or intention anywhere (a thread, the project chat, an idea-board note), it gets a row here the same day, with a pointer to where the full plan is written.

| ID | Check by | Arc | Next step | Plan in | Owner | John decides | Status |
|---|---|---|---|---|---|---|---|
| A01 | 2027-01-29 | Supreme Court: three seats end in Y14 M7 (Mevra, Careth, Aldren); Thoss nominates Herbert Sole for one | A record of the seat classes (§19.10(2) lot), then the Y14 M7 openings and Temporary Associate Justices | STORY-STATUS (Supreme Court) · POLITICAL-CHARACTER-PLANNING §8 | federal | The other two nominees; confirmation outcomes | open |
| A02 | 2027-01-29 | Korda ratification referendum, after the election | Elections Panel's affected-electorate determination and ballot date | STORY-STATUS (Korda) · this page, decisions of November 21 | korda, federal, kelvant | The outcome | open |
| A03 | 2027-01-29 | Fiscal equalization after the vote: the Executive Monitor's audit of the new formula | The EM's certification step once an equalization law passes (M12) | this page, pre-election table row 1 · POLITICAL-CHARACTER-PLANNING §10 | federal, monitors | The audit finding | open |
| A04 | 2027-01-29 | Argent Ridge: housing bill outcome, the repeal campaign, a possible Varek citizen initiative | Housing bill (NRS 088) committee step; repeal signature progress | STORY-STATUS (Argent Ridge) · DESK-CLOCK | federal, varek, norvane | Whether repeal or protection prevails | parked |
| A05 | 2027-02-12 | Fair Start petition: a two-phase citizen initiative (§13.1), found eligible in NRS 119 | A Phase One signature-progress record | STORYLINES-Y14 §E · STORY-STATUS | federal, caldenmere | — | open |
| A06 | 2027-02-12 | Thoss after the election: rebuilding her working majority; the unused public voice | Coalition talks once the results (M15) publish | POLITICAL-CHARACTER-PLANNING §3 | federal, partisan-media | The coalition's shape | open |
| A07 | 2027-03-01 | Toren River low-flow dispute | A dry-season flow record in Year 14, only if earned | STORY-STATUS (Toren River) · STORYLINES-Y14 (Held) | federal | — | parked |
| A08 | 2027-03-01 | Living Crossroads: the next game installment | Choose a new unsettled story for it | STORY-STATUS (Living Crossroads) | editor | Which story | parked |
| A09 | 2027-06-01 | Kelvant: State Senator Rilla Wexler runs for Governor in Year 16 | Nothing before Year 15; then put the Years 8/12/16 cycle on the record | POLITICAL-CHARACTER-PLANNING §11 | kelvant | — | parked |
| A10 | 2027-06-01 | Rehn and Corindal long-range arc (with Corindal Industrial Partners) | Runs unseen at John's request; no plan is written here | POLITICAL-CHARACTER-PLANNING §4 | corindal | — | parked |
| A11 | 2026-12-16 | An Indigenous Governor of Kelvant who pushed the Korda idea (John's recollection, December 2026) | None: John dropped it on December 10, 2026, because the published Korda story already took the economic route | not written anywhere | — | — | dropped |
| A12 | 2026-12-29 | Thoss the deal maker: a rumor that she brokered the Korda Convention compromise, then deal-making beats into the election and after (John, December 10, 2026) | Rumor piece published as news 157 (The Verentum Review, Halen Druse). Month 3 poll (Thoss 46%, up 2, within the margin of error) staged December 15 as news 158, ahead of Election Day; awaiting John's merge. Korda's optional reply: pitched December 15 (inbox 42c217c3), cleared for the desk to draft | POLITICAL-CHARACTER-PLANNING §12 | partisan-media, korda, public-opinion, federal | Whether the rumor is ever confirmed; whether the equalization deal shows her hand | open |
| A13 | 2027-01-29 | Corindal audit reconstruction: the reconstructed Year 9 §15.3(2) submission and a Corindal Register entry (Years 5–9), then the *Corindal Ledger* retrospective (forms chosen by John, December 10, 2026) | Monitors and Corindal desks draft both forms after M08 and M11; John approves each draft before staging | this page, Running in the background · CORINDAL-AUDIT-RECONSTRUCTION | monitors, corindal | Approval of each draft | open |
| A14 | 2027-03-01 | Remote voting after the election: a debate story, a possible §13.2 initiative, a Supreme Court case, the coercion question (John and the Central Editor, November 19, 2026) | Nothing before M15 certifies; then the first debate piece | ELECTION-TRACKER, Held for after the election | federal, election-tracker | Whether the initiative or a court case is pursued | parked |
| A15 | 2027-01-29 | A documented public-opinion poll for the stats section (question, population, fieldwork, sample, method, undecided, weighting) | Build after the results publish | POLITICAL-CHARACTER-PLANNING §6 · STORY-STATUS (parked) | editor, public-opinion | — (kept as a planned arc by John, December 11, 2026) | open |
| A16 | 2026-12-31 | The Runnelstones: backstory for the family behind Runnelstone University (home of the Torenthia Index poll), possibly including a push for Caldenmere's education article and an endowment to build the country's best university (John, December 15, 2026) | Caldenmere desk files a HISTORY: piece after its M16 ballot filing (ASSIGNMENTS, GO) | caldenmere/ASSIGNMENTS.md | caldenmere | Approve the family history and any names | open |
| A17 | 2027-06-30 | Thoss's tenure: she stays Civic Consul at least three to five more real-world years unless the story goes somewhere unexpected (John, December 16, 2026). Election results must not produce an Assembly that would immediately remove her (§2.6); anything short of that is open | No step due; re-check at each election and any constructive-vote threat | this page, M19 · POLITICAL-CHARACTER-PLANNING §3 | editor, story-clock | Only if the story heads somewhere that would end her tenure | parked |

The election-season threads (fiscal votes, the Executive Monitor nomination, Lake Varda) are tracked in the Milestones table above, not here.

## What must be finished before the election vote (proposed order)

| # | Thread | Where it stands | Next published step | Owner |
|---|---|---|---|---|
| 1 | **Fiscal equalization (§12.6)** | Correction window closed (NRS 272); staff illustrations staged (M04, NRS 319, illustrative weights only); no adopted formula, weights, envelope or bill. EM Year 13 certification found no failure; no ninety-day clock. | Committee recommendation and markup (M07), bill, votes. Passes as a qualified success before the vote; the EM audit is left for after. | Fiscal Tracker, Federal, Assembly and Senate desks |
| 2 | **Election package** | Electoral period opened and Election Day set as Month 3, Day 24 (NRS 302, published). Four Legat Consul candidates qualified. Ballot-order lot not yet held. The Panel's counter worksheet shows the four qualified names with no order (news 150). | Ballot-order lot (M05), the ballot form (M17), polling-place preparations. Practice-ballot materials are already published (NRS 132). | Election Tracker, Federal |
| 3 | **Executive Monitor succession** | Seven pool members eligible; Speakers' consultation notice (NRS 123); no published nominee (John chose Edda Marsh on 2026-12-09; M08 records it). Solt's term end and the spring-ballot confirmation are stated in NRS 303 (published); news 149 is opinion only and establishes no nominee or clock. | Nomination (M08) and JM disclosure findings (M11). | Federal, Monitors |
| 4 | **Lake Varda / Valedon accord** | Conference opened in Month 1; no agreed text; Sunderland silent. | Text agreed ad referendum, then Senate ratification (two-thirds). Planned for Month 3, with Carrow's record in the campaign. | Federal, Foreign |
| 5 | **Argent Ridge** | Housing bill NRS 088 in committee, no disposition (latest action NRS 118). Norvane refused Trust consent; a Norvane citizen initiative is an open idea for its desk. Repeal signature period runs up to eight months from Month 9, Day 12; the calendar convention is unresolved. | Bill outcome and Thoss's reconsideration notice. Keep repeal and Trust protection separate. Background beats only. | Federal, Norvane, Varek |

## Running in the background (no election deadline)

- **Korda ratification (after the election; a campaign issue before it):** electorate verification open (NRS 091 authenticated LC-N1 to LC-N3); no final electorate, ballot language or date; Kelvant consent, the joint Monitor assessment and Senate ratification still required. Kelvant's Constitution does not say which institution would approve a transfer (news 148).
- **Corindal audit reconstruction:** Round 3 account approved 2026-12-05. On 2026-12-10 John chose the publishable forms: the Monitors' reconstructed Year 9 §15.3(2) submission and a Corindal Register entry (Years 5–9), with the *Corindal Ledger* retrospective after the entry publishes. The desks draft; John approves each draft before staging. The Monitors' succession milestones come first.
- **Elin Thoss:** working support stands at 266 (installation vote was 274). The election changes the arithmetic; only a named successor and an absolute Assembly majority removes her.
- **Due dates already set:** MA State of the Economy report and the Judicial Pool quarterly return, both no later than Year 14, Month 5.
- **Quiet or parked:** each has a row in the Arcs table above (Toren River, Corindal, the Supreme Court seats, Fair Start). Maren Sollis stays irregular, with no arc.
- **Held for after the election:** remote voting debate, §13.2 initiative, Supreme Court case on implementation, coercion question, paper plus check code (see the election tracker).

## Decided by John (November 21, 2026)

1. **Korda ratification vote:** after the election. Korda can be a campaign issue in the meantime. The Elections Panel finishes the electorate determination and sets the date first.
2. **Executive Monitor confirmation:** it must fit the constitutional timeline. §9.3 sends the nominee to a **national popular vote** at the next federal electoral period (timing set by statute), not to a legislative vote. The legislative part is the nomination: the Assembly and Senate Speakers nominate jointly, in the current session, with the 60-day lottery fallback, and the Judicial Monitor's disclosure findings are published before the vote. Plan: nomination in the current session, confirmation on the bundled ballot.
3. **Argent Ridge:** Varek consented and Norvane refused. John likes a citizen initiative, possibly at State level, as a Norvane storyline, since designation needs the host State's consent (§18.4). The Norvane desk judges whether and how; the mechanism must come from Norvane's own constitutional process, which the record has not established. No repeal endpoint date until after the election.

## Decided by John (December 4, 2026)

1. **Schedule:** the milestones above. Results by January 22, 2027; early February is the latest the payoff can go.
2. **Reya Solt's term:** her ten-year term began with the spring Year 4 federal electoral period and ends at the close of the spring Year 14 one. The founders aligned it so that the confirmation vote on her successor falls on the regular spring Year 14 Election Day; the confirmed successor takes office at the moment her term concludes (§9.3, scheduled succession). The exact day follows the Panel's notice of Election Day. Recorded in the Story Bible, STORY-STATUS and the cast registry; a published record (M03) must state it before any story relies on it.
## Decided by John (December 9, 2026)

1. **The Speakers' nominee (M08):** Hosk and Brandt jointly nominate **Edda Marsh** from the Executive Monitor pool, in Month 3 and well before Election Day. It is the compromise name: Hosk preferred Ilse Warrend and Brandt preferred Joren Tavish, and each gave up a first choice. The process is by the book; the sixty-day lottery fallback never starts, because it runs from a vacancy and Solt holds office until her term concludes.
2. **Disclosure findings (M11):** the Judicial Monitor publishes its findings on Marsh's disclosure record before the vote. They find no disqualifying interest and note one item she filed late and corrected herself, which was lawful. That is the only friction.

## Decided by John (December 5, 2026)

1. **Correction window (M01):** closes with the Joint Committee's closing record itself, at the end of Month 2; no separate future close date.
2. **Election Day (M02):** Year 14, Month 3, Day 24. The Panel's first formal notice sets it and opens Month 3.
3. **Senate seats due:** the Senate class whose six-year terms end in Year 15 (about a third of the seats; §3.5 gives each State two senators in staggered classes, so not every State has a seat in it), including Selvane's seat. Corindal's seat in that class is not contested, as its Year 11 seat went unfilled.

All three are recorded in STORY-STATUS (and the Corindal line in the Story Bible); each enters canon in print only when its milestone record publishes.

## Slips and watch items

- **M02 and M03 staged together (2026-12-09)**, two days ahead of their December 11 target, as NRS 302 and 303 in the same PR, after the day's Month 2 routine records (NRS 291 to 301) so record numbers stay in date order. **M04** (staff illustrations, December 15) and **M06** (Lake Varda session, December 18) are now MILESTONE assignments on the Federal desk, which runs Monday, Wednesday and Friday. **M05** (ballot-order lot, December 18): John decided on December 9 that it is a recorded random draw; it is now a MILESTONE assignment on the Federal desk, after M04.
- **M04 to M06 and M16 land December 14 to 19 (Story Clock desk, December 11).** M04 was filed early (December 11) and is staged as NRS 319 in PR #541, which frees the Federal desk's December 14 and 16 runs for M05 and M06. The M16 assignments to Orath, Solara, Caldenmere, Selvane and the Election Tracker are issued (PR #540).
- The older storyline plan is behind the published record on the housing bill (planned to pass in Month 1; still in committee). Treat `STORYLINES-Y14.md` as a menu, not a schedule.
- No exact election date, ballot-order lot, published EM term-end record or Korda referendum date exists yet. Any of these can move the fictional date to Month 3, so each is set by a published record, never by a desk.

## How this page is kept

The Story Clock desk (Fridays) compares every thread with the calendar and advises; the Central Editor folds its report into these pages. The desk-facing version is `docs/torenthia/agents/DESK-CLOCK.md`, which every desk reads each run (it is in the roster's shared sources). It carries in-world timing windows only: no real-world dates, no planned outcomes. The Central Editor keeps the two pages in step. The desks choose how a thread moves; the clock sets when it must reach a decision point.

The daily review reads this page and updates it in the day's notes PR when a published record moves a thread, including the Status columns of the milestone and arc tables. The desk editor's daily triage opens with the pacing report computed from that table (overdue, due soon, and the decisions John owes), so a slip shows up the day it happens. The review mentions the clock to John only when a milestone slips or a decision above is needed.

**Arcs, for the reviews.** The daily review reads the "Story arcs" section of the triage (or runs `npm run newsroom:pacing`). For each arc past its check-by date it either adds an assignment to the owner desk or re-dates the row with a reason in the day's notes PR, and tells John in one plain line which it did. For each `idea` row it asks John the question in the row. When a published record moves or finishes an arc, it updates the row in the same PR. The weekly ops review ends its clock section with **Storylines at a glance**: one plain sentence per open or parked arc (what it is, where it stands, the next step and its check-by date, and anything waiting on John), with no file names.
