# Idea board

Ideas the desks have proposed: storylines, characters, reactions and "what ifs." The desk editor routes them here from each day's triage, the Central Editor puts the week's ideas on the board every Monday, and John decides which move forward.

## Domain work: World-building and Profile cards

Since 2026-12-05 each desk is the steward of its domain (see "Your domain" in `agents/NEWSROOM-RULES.md`). Besides story pitches, desks file **domain builds** (title `DOMAIN: …`, kind `other`: how their realm is run, who holds its offices, its parties, press and employers) **histories** (title `HISTORY: …`, kind `other`: how a place, institution or party came to be) and **profiles** (title `PROFILE: …`, kind `character`: one to three people in the registry's shape). Both are always ideas: the triage sends them here, never to an editor slot, and labels them `WORLD-BUILDING ·`, `HISTORY ·` or `PROFILE ·`. They add to the desks' stories and pitches; they don't replace them.

- On the board, the Central Editor titles the card `World-building: …`, `History: …` or `Profile: …` so John can tell them from story pitches, and puts the desk's `Desk view:` paragraph, if any, in the story text.
- **GO on a World-building, History or Profile card is not an assignment.** It means "make this canon." The Central Editor writes it into canon in one PR that updates every tracker it touches: people in `_data/worldRegistry.json` (with a `chart` entry so they show in the Who's Who: place, group, line and story from the profile), `KNOWN-NAMES.md` (regenerate with `npm run world:names -- --write`), the story bible, the State page where it records the State's government, the picture list and image guide if a portrait is planned, and the desk's brief, moving the item from Missing to Established. The card shows "Made canon" once the PR is open.
- LATER and NO work as for any card. A profile with several people may be split into one card per person if John wants to pick among them.

## Where John marks them

The board is a private phone page: <https://claude.ai/artifact/McG5YjLTR7phxbvWJHbDTC>. Each idea is a card with the desk, a one-line pitch, the story in two or three sentences and the desks that could react. Three buttons, **GO**, **LATER** and **NO**, save at once. Tapping the same button again undoes it. The tabs at the top sort cards by status.

- **GO** on a story pitch becomes an assignment on the next daily review (GO on a World-building, History or Profile card is handled as above): the proposing desk's `ASSIGNMENTS.md` gets an item under `## Open` (and each reacting desk's, when the idea names them), and the card shows "Assigned." A desk with an open assignment runs that week even in an off week of its cadence.
- **LATER** stays on the board, parked.
- **NO** stays on the board in the NO tab in case John changes his mind.

## How the Central Editor runs it

The board's data lives in the page's database, collection `ideas`, one document per idea. The Central Editor reads and writes it with the `ArtifactData` tool, using the page's URL above.

Document fields: `week` (the Monday, `YYYY-MM-DD`), `order` (number within the week), `desk` (display name of the proposing desk), `title`, `pitch` (one plain sentence), `story` (two or three sentences, no jargon, no file paths), `react` (desks that could react, may be empty), `status` (`pending`, `go`, `later`, `no`), `decidedAt` (set by the page), `assignedAt` (set by the editor once the assignment exists), `sourceKey` (the inbox key of the filing). Ids look like `w20261123-korda-1`.

- **Mondays:** put the past seven days' idea-board items on the board as `pending`. Delete any document with `example: true` (the first board ships with three sample cards).
- **Every day:** read the board. For each `go` idea without `assignedAt`, add the assignment, set `assignedAt`, and record it in the log below. Note `later` and `no` decisions in the log once.
- If the `ArtifactData` tool is unavailable in a run, put the week's ideas in the log below instead and tell John.

## Log

Decisions and assignments, newest first, one line each: date, desk, idea, decision, what was assigned.

- 2026-12-08 · Assignments for John's 2026-12-07 GO cards: the four State-test cards (`w20261207-harren-1`, `-aldenmere-1`, `-caldenmere-1`, `-varek-1`) are assigned to their desks to draft the two tests each in full (Harren, Aldenmere, Caldenmere, Varek ASSIGNMENTS), for John's approval before staging; the Aldenmere and Caldenmere flags (default review period wording, the sixty-day clock) are in the assignments. The three World-building cards (`-selvane-1`, `-kelvant-1`, `-merath-1`) are canon work for the Central Editor and are not desk assignments. Monday 2026-12-14 board candidates carried from the triage: Korda, "The Correction Window Closes; Korda Keeps Its Tables Local" (inbox `24a11744`, see Korda NOTES).
- 2026-12-07 · John marked all seven Monday cards **GO** (`w20261207-harren-1`, `-aldenmere-1`, `-caldenmere-1`, `-varek-1`, `-selvane-1`, `-kelvant-1`, `-merath-1`) and settled the triage flags on the World-building cards, so the canon PR needs no further question: **Kelvant** keeps the Lieutenant Governor (Kelvant §2.5 creates the office; the triage flag was wrong), Governor Rilla Wexler and Lieutenant Governor Hollis Grant (both clear on the known-names list); **Selvane** keeps "Adela Renn" (the published Year 10 name; unrelated to Adel Weyland, note both in the registry), Leren Voss as Chief Administrator and new Deputy Governor Farren Kells; **Merath**: Reedford is the municipality designated as seat of government by General Assembly law, and the Reedford Municipal Office stays its own elected local government (§5.5). John also approved the two banked State-test drafts: Orath test 03 (inbox `ec04cea9`) and the Arvane harbor-shuttle test (inbox `8926964c`), to be staged as filed.
- 2026-12-07 · Monday board: seven ideas put on the board as `pending` (`w20261207-harren-1`, `-aldenmere-1`, `-caldenmere-1`, `-varek-1`, `-selvane-1`, `-kelvant-1`, `-merath-1`): four backdated State-test pairs (Harren, Aldenmere, Caldenmere, Varek) and three World-building cards (Selvane, Kelvant, Merath). The Kelvant card needs a State provision for the Lieutenant Governor or the office dropped; the Selvane and Merath cards carry the name and Reedford checks noted in the triage. No GO ideas were waiting for assignment. The Orath test 03 draft (inbox `ec04cea9`, the filing of GO `w20261130-orath-1`) and the Arvane harbor-shuttle draft (inbox `8926964c`) are proposals for John's approval, not new cards.
- 2026-12-06 · Selvane desk · World-building: Selvane's sitting Governor, Deputy Governor and Chief Administrator (inbox `b45613a0`) · held for the Monday board. The constitutional anchors hold (State §§25–29); the Year 10 names come from a State test page, not a sitting-officer record, and Adela Renn sits one letter from Adel Weyland. No GO ideas were waiting for assignment; nothing new was decided on the board today.
- 2026-12-05 · No new GO ideas on the board; nothing new decided there today (it is Saturday: no Monday board). Fulfilled GO items: Norvane's ledger (news 152, PR #484) and the Partisan Media worksheet reaction (news 153, PR #485). The Arvane harbor-shuttle test (`w20261130-arvane-1`) was filed as a proposed Year 4 test and is banked for John's approval.

- 2026-12-04 · Varek desk · State tests 02 and 03, "The First Interim Winter" (Year 3, Month 10) and "The Winter Roads Coordinator" (Year 9, Month 1) (inbox `a80f8c81`) · held for the Monday board. Both hold against the State constitution (§§1.3, 2.4, 5.3, 5.7, 6.1, 9.2, 9.3(b), 9.6); the Court outcomes are the desk's proposals, and the Finance Committee's "interim schedule" is the desk's proposal (§9.3(b) says the formula is set by law). No GO ideas were waiting for assignment.

- 2026-12-03 · Caldenmere desk · State tests 02 and 03, "The Harbor Access Bill and the Sixty-Day Clock" (Year 4, Month 6) and "The Tidegate That Was Not Only Local" (Year 11, Month 3) (inbox `53088cc0`) · held for the Monday board. Both hold against the State constitution (§§3.3, 3.5, 3.7, 7.3; §§1.8, 1.11, 4.3, 5.1, 5.3, 5.4); the case outcomes are the desk's proposals, and Test 02 should not re-argue §3.9, which published test 01 used. No GO ideas were waiting for assignment.
- 2026-12-02 · Aldenmere desk · Constitutional tests 02 and 03 (inbox `bbff5ca7`) · held for the Monday board. Both tests hold against the constitution (§§3.2(b), 3.3(b), 3.7, 4.7, 9.1, 9.3) and the Department of Environmental Protection is a named department; the Court outcomes are the desk's proposals, and the pitch's "statutory default period" should read "set by law or, absent a law, thirty days." No GO ideas were waiting for assignment; nothing new was decided on the board today.
- 2026-12-01 · Arvane, Federal, Orath and Varek ideas marked **GO** on 2026-11-30 (`w20261130-arvane-1`, `-federal-1`, `-orath-1`, `-varek-1`) · assigned to the proposing desks (Arvane and Orath as backdated State tests, Federal as an `other` proposal checked against the fiscal tracker, Varek as a canon article); Varek also gets an optional reaction to the Federal item.
- 2026-12-01 · Aldenmere desk · The water notice on the window (`w20261130-aldenmere-1`) · **NO** · logged; stays on the board.
- 2026-12-01 · Harren desk · Constitutional tests 02 and 03 (inbox `235b9383`) · held for the Monday board. The proposed place names Ashwold County and Kettlesham pass the registry near-name check (no neighbors); both tests are historical proposals with conditional High Court outcomes.
- 2026-11-30 · Monday board: five ideas put on the board as `pending` (`w20261130-aldenmere-1`, `-federal-1`, `-varek-1`, `-arvane-1`, `-orath-1`). The Arvane and Orath pitches state their court outcomes as proposed; the Federal pitch must name the Joint Committee as the only body that could close the NRS 128 window. No GO ideas were waiting for assignment.

- 2026-11-28 · Federal desk · Three ways the first formal notice could open the ballot (`w20261123-federal-1`) · **GO** · assigned to the Federal desk (canon article) and Election Tracker (note on publication).
- 2026-11-28 · Kelvant desk · Who speaks for Kelvant when the lake agreement arrives? (`w20261123-kelvant-1`) · **GO** · assigned to the Kelvant desk (canon article); Korda desk offered an optional reaction.
- 2026-11-28 · Norvane desk · The equalization ledger at the shore (`w20261123-norvane-1`) · **GO** · assigned to the Norvane desk (canon article, fiscal language checked); Varek desk offered an optional reaction.
- 2026-11-28 · Selvane desk · The filing seat: Weller County waits for a ballot date (`w20261123-selvane-1`) · **GO** · assigned to the Selvane desk (canon article); Election Tracker to note on publication.
- 2026-11-28 · Verdmont desk · The high-pass closures and the first question of spring (`w20261123-verdmont-1`) · **GO** · assigned to the Verdmont desk (canon article, new outlet proposed); Election Tracker to note on publication.
- 2026-11-28 · Merath desk · A revised westbound quote, and a manufacturer counting the hours (`w20261123-merath-1`) · **NO** · logged; stays on the board.
- 2026-11-28 · Arvane desk · The State-Operated Harbor Shuttle (inbox `1eef6496`) · held for the Monday board; the desk editor flagged that the pitch states the §7.9 holding as settled, so it goes on the board as proposed.
- 2026-11-20 · Federal desk · A worksheet with four names, and no order (`w20261116-federal-1`) · **GO** · assigned to the Federal desk (canon article, with fixes), Election Tracker (note on publication) and Partisan Media (opinion column after publication).

## Keeping the board clean

Before adding a card, the Central Editor checks the board for the idea's `sourceKey` (the inbox key of the filing). If a card already carries it, the idea is skipped, whatever its status. A desk that re-pitches the same premise under a new key is noted, not carded again, until its first pitch has an answer. Ideas filed as finished articles are flagged by the desk editor: card the premise, and note that the desk wrote a full draft too early.
