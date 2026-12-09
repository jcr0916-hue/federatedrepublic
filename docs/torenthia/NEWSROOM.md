# Torenthia newsroom — how it runs

Each desk speaks for one jurisdiction or institution. Desks propose; the Central Editor reviews; John decides what becomes canon.

## In plain terms

A plain-language version of this page, with a diagram, is John's doc [How the newsroom desks work](https://claude.ai/artifact/GEwGVwC9N9RWVbR62aTrCy) (written 2026-12-09). Keep it in step when the flow below changes. In short:

- A desk is a roster line in `agents/desks.json` plus three files in its folder: `BRIEF.md` (its job), `ASSIGNMENTS.md` (its to-do list) and `NOTES.md` (the editor's feedback). Every desk also reads `agents/NEWSROOM-RULES.md` and the shared sources. Files are read from `main` at each run, so a merged change applies at the next run.
- Every day the desks that are due write one filing each (DeepSeek models, not Claude) into a private inbox. Claude sorts the day (desk editor, 16:37 UTC), then the Central Editor (17:05 UTC) edits the shortlist, updates the trackers and opens a draft PR.
- John's levers are merging PRs (the only way anything reaches the site), GO / LATER / NO on the idea board, and the milestone decisions in `STORY-CLOCK.md`.

## The flow

1. **Every day at about 16:07 UTC**, the Vercel schedule `newsroom-daily` calls `api/newsroom-run.js` on the website project. Vercel Schedules may start a run up to 15 minutes late on the Hobby plan, and in rare cases runs it twice. A duplicate costs a few cents and the editor discards the extra draft.
2. The function reads [`agents/desks.json`](agents/desks.json) from GitHub `main` and runs each enabled desk scheduled for that weekday.
3. For each desk, **DeepSeek V4 Pro (August 2026 release) plans** one item using the story status, the story bible, and the desk's brief, assignments and notes. **DeepSeek V4 Flash writes** it with the full Constitution added. Either step can decide nothing is worth writing.
4. The draft goes to the existing Cloudflare inbox as `PROPOSED`, under that desk's name.
5. **At about 16:37 UTC, the desk editor sorts the day.** The `newsroom-triage` schedule calls `api/newsroom-triage.js`, where Claude Haiku 5.5 reads each new filing's declared track and attention (the `[canon · high · timely · touches: …]` tag at the start of its summary), each canon filing in full, the story status and the story clock (it ranks a filing higher when it adds the next step to a listed thread). It ranks canon filings for the Central Editor's three daily slots (the rest go to bank or back to the desk), routes ideas to the weekly idea board and records through, flags anything that looks wrong at a glance, and files its triage to the inbox as desk `desk-editor`. It needs no canon; the desks have already checked their own work against it. It discards nothing. Each report ends its summary with `[through <time>]`, the moment it listed the inbox; the next run starts there, so a filing is sorted once (a fixed 26-hour window had sorted the same filings twice). An idea filed as an article, or longer than 700 words, is flagged in code as a draft where a pitch belongs. It is also given the open assignments John marked GO (bullets that say GO under `## Open` in the ASSIGNMENTS.md of each desk filing canon that day). A canon filing that carries one out goes to `editor` ahead of the rest, marked `GO ·`, and is never banked for having no new clock step; if the model banks one anyway, code moves it to `editor` with a flag. It can still be returned for a concrete problem, with the reason given. **Election milestones** rank above GO: a canon or record filing whose title or summary names a milestone ("MILESTONE M02") from the table in `STORY-CLOCK.md` goes to `editor` first, marked `MILESTONE Mxx ·`, and code moves it there if the model banked it or sent it to records. The triage opens with the **pacing report** computed from that table (overdue, due within a week, and the decisions John owes, with an on-track or behind verdict; also `npm run newsroom:pacing`), and files it even on a day with no new filings when a milestone is overdue. While any milestone is overdue, at most one canon piece that is neither milestone nor GO keeps an editor slot; code banks the rest with a flag. Working reports of kind `report` from the Monitors and Corindal desks (the joint audit reconstruction) skip the model like the trackers do and lead the triage for the Central Editor to read. If its reply leaves filings out, or its keys match none (keys are matched leniently: exact, then filing id, then unambiguous title), it is asked once more for the whole set; anything still missing follows the track its desk declared (records to `records`, ideas to `idea-board`), and only a canon filing stays `unsorted` for the Central Editor to rank. The report then opens with a note saying how many filings the model sorted and which returned keys matched nothing. The desk editor ignores the run report below.

**Run report and edit log.** After every scheduled run, `api/newsroom-run.js` files one report from the pseudo-desk `newsroom-run` listing every due desk's outcome and any skip reason or error (Vercel keeps its own logs for only an hour, so a silent desk used to leave no trace). The Central Editor reads it in the daily review and marks it `ARCHIVED`. A desk with an open assignment may skip only by naming what blocks the assignment. When a desk story is published, the Central Editor logs its size of change in [`agents/EDIT-LOG.md`](agents/EDIT-LOG.md) with `npm run newsroom:edits -- --log <draft> <published html> "news NNN · desk · title"` (word-level comparison of the filed story against the published one; the notes in each desk's `NOTES.md` say why).
6. **At about 17:05 UTC, the Central Editor reviews.** Starting from the triage, it checks and edits only the shortlisted canon filings and anything flagged, skims routine records, updates each desk's notes, and stages accepted items as draft PRs. On Mondays it also puts the week's ideas on the [idea board](IDEA-BOARD.md), a phone page where John taps GO, LATER or NO; each day it turns new GO taps into assignments. John merges.

Each run reads every file at one `main` commit, recorded as `commit:<sha>` in the submission's `sourceRefs`. Before any model call, each desk confirms its inbox key works and that it hasn't filed within the last six hours, so a duplicate delivery costs nothing. A run with any failed desk returns an error, so it shows in the schedule's history and error rate. Vercel doesn't retry failed runs. The writer step has whatever time the run has left once the planner finishes (up to 270 s, inside the function's 300 s limit); a desk's `"timeoutMs"` in `desks.json` sets a lower or fixed limit. The run report shows each desk's planner and writer time beside its output tokens. A writer reply that isn't valid JSON (a stray quote, or a reply cut off at the token limit) gets one repair request in the same run, and the report then shows a `writerRetry` time; a second bad reply fails the desk with both reasons.

Nothing runs on anyone's computer. Nothing an agent writes reaches GitHub or the website without the editor and John.

## Controls

| To do this | Change this on GitHub `main` |
| --- | --- |
| Pause every desk | `"paused": true` in `desks.json`, or disable `newsroom-daily` under Vercel → Schedules |
| Run now | Vercel → Schedules → `newsroom-daily` → Run Schedule (only desks due that weekday run) |
| Pause one desk | that desk's `"enabled": false` |
| Change how often a desk runs | its `"days"` (weekdays), plus `"everyWeeks": 2` or `3` to run only every second or third week; `"weekOffset"` staggers desks on the same interval |
| Give a desk work | add a line under **Open** in its `ASSIGNMENTS.md`. The desk works the first open item, so put an item another desk is waiting on above newer ones, and move finished items to **Done** the day they are filed. A desk with an open assignment runs every week on its days, even if its cadence is every second or third week, until the assignment moves to Done |
| End a temporary desk | `"until": "YYYY-MM-DD"` on the desk: it stops running after that UTC day (the election tracker has one) |
| Change models | `defaultModel`, `planner.model`, or a desk's own `model` |

Each change takes effect at the next run, with no redeploy needed.

## Cost

Each desk run costs about 3–5 cents at November 2026 Gateway prices; records desks write with Flash alone, at about 1.5 cents a batch, and the desk editor's daily triage costs under a cent. The planner reads about 24,000 tokens and the writer about 67,000.

- The planner uses `deepseek-v4-pro-0813`, which is billed at double rate from 00:00 to 14:00 UTC. Keep the schedule outside that window; it runs at 16:07 UTC.
- Rules and shared sources lead every prompt, so desks running at the same hour are billed for that shared material at cache rates.
- Vercel's free $5 of Gateway credit every 30 days covers about 100–150 runs. Buying Gateway credits ends that free grant.

The **Federal Records desk** (`federal-records`) files a batch of three to five routine federal NRS records on Tuesdays, Wednesdays and Fridays, continuing the series in its [`REGISTER.md`](agents/federal-records/REGISTER.md). The editor stages accepted records as `worldMundane` NRS entries with no jurisdiction or arc tags, so they stay in the NRS archive and off the front pages, and updates the register. Routine records run in the background: they aren't announced or posted and don't count toward the daily cap. An occasional record may carry a quiet thread toward a possible future storyline; the register tracks them.

Every State and Territory desk also has a **records desk** (`<id>-records`), set by the `records` block on its roster entry. Once a week it files two to four routine entries for that jurisdiction's own record system (the Arvane State Record, the Caldenmere Registry and so on), using the shared [`RECORDS-BRIEF.md`](agents/RECORDS-BRIEF.md) with the desk's own brief and constitution as context. Each jurisdiction may keep a `RECORDS-REGISTER.md`, `RECORDS-NOTES.md` and `RECORDS-ASSIGNMENTS.md` in its folder; the editor creates them as entries publish. Like federal records, these run in the background. **Staging a State's entries:** each State's record system is named in `_data/recordSystems.json`, and a staged entry sets `worldRecordSystem`, the matching `worldOutlet` and `worldJurisdictions`, and `worldMundane: true` (`npm run world:new -- --kind nrs --record-system <State>` writes these). The page header then reads the State's record system instead of the National Record System, and the entry appears on the State's profile and under that system in the Record page's Source filter. Entries keep their shared NRS number. Territories file to the National Record System under their Compacts, so their entries stay tagged by jurisdiction only.

Desks report even when nothing is planned for them: a desk may react to events elsewhere or bring an idea of its own, and the editor banks good material that isn't used right away.

Cadence follows the story: the Federal desk reports regularly, desks with a heated storyline report more often, and quiet desks drop to every few weeks.

## Desks as domain stewards

John's decision (2026-12-05): each desk is the steward of its domain, not only a writer of news. Besides stories and records, a desk may file **domain builds** (`DOMAIN:` titles), **histories** (`HISTORY:` titles) and **profiles** (`PROFILE:` titles) that fill in how its realm is run and who runs it, and may end any filing with a `Desk view:` opinion. The rules are under "Your domain" in [`agents/NEWSROOM-RULES.md`](agents/NEWSROOM-RULES.md). Each State desk's brief has a **Known and missing** list of the gaps to fill, which the Central Editor updates as John approves work.

- **Priority:** milestones, then GO assignments, then other open assignments; with none of those open, a desk chooses freely each run between a story, a record, a pitch and domain work (an option, not a quota). Code treats any `DOMAIN:`, `HISTORY:` or `PROFILE:` title as an idea (`domainType` in `api/_newsroom-core.js`), and the triage moves it to the idea board if the model routed it anywhere else, so it never takes one of the editor's daily slots.
- **Approval:** these filings reach John as World-building, History and Profile cards on the [idea board](IDEA-BOARD.md). GO there means "make it canon": the Central Editor writes it in, updating every tracker in the same PR. Approved people feed the Who's Who through the registry's `chart` entries.
- **Cadence:** no extra runs. The State desks' constitutional-test rounds are parked under `## Paused` in their ASSIGNMENTS.md until the election results publish (2027-01-22), so a State desk with no other open item runs on its normal every-other-week cadence and spends that run on domain work.

## Continuity: registry, coverage and trackers

Four pieces keep the cast and the storylines consistent without the Central Editor checking by hand.

- **Cast registry** (`_data/worldRegistry.json`). People, outlets, avoided names, name-collision groups and the live threads. `npm run check:world-registry` (also part of `world:publish-check`) reads records changed on a branch and flags avoided names, a byline at the wrong outlet, an unregistered byline or outlet (with a note when its first name is one letter from an existing one), a bare surname when both members of a collision group appear, and pronouns that contradict a locked pronoun. Every result is a warning; fix the text, or update the registry if it is out of date. `--all` audits every record and `--evidence` prints pronoun counts for review. Pronoun locks were seeded from the published text and are open to John's correction.
- **Known names and places** (`docs/torenthia/KNOWN-NAMES.md`). `npm run world:names -- --write` lists the cast, the outlets, and the bodies, offices, programs and places that published records already use, by jurisdiction, with the avoided names and any pairs that may be one thing under two names (a name one letter from another, a Harbor and a Port Authority). Every desk reads it as a shared source, and the desk editor reads it in triage. Desks stay free to invent; the list exists so they reuse what is there and do not create a near-twin. `npm run world:names -- --check <file>` compares a draft with the list and prints near-names and the new bodies and places it introduces; it only reports. Like the coverage report, it is exact, not model-written, and the Central Editor regenerates it in any PR that publishes World records.
- **Coverage report** (`docs/torenthia/COVERAGE.md`). `npm run world:coverage -- --write` counts the last 20 stories and 40 NRS records by outlet, byline, jurisdiction, arc and thread, how recently each thread's people were named, and flags concentration (over 35% from one outlet or byline) and quiet arcs, jurisdictions and candidates. It is exact, not model-written. The Central Editor regenerates it in any PR that publishes World records, so it is current at merge.
- **Thread trackers.** A tracker desk keeps a living file for one thread and reports weekly. It files kind `report`; the desk editor's triage lists reports from the desks in `triage.passThroughDesks` first, under `tracker`, without a model call, and the Central Editor reads them directly. The Election Tracker desk (`agents/election-tracker/`, Mondays and Thursdays until the results publish, until 2027-02-28) keeps `ELECTION-TRACKER.md`, checks the candidates for drift, and recommends beats. The Fiscal Equalization Tracker desk (`agents/fiscal-tracker/`, Wednesdays, until 2027-02-28) keeps `FISCAL-TRACKER.md` for the §12.6 review: it records what is published, tracks the ladder from the correction window to a vote as proposals, and never decides an outcome. The Story Clock desk (`agents/story-clock/`, Fridays, until 2027-02-28) tracks every thread against the calendar in `STORY-CLOCK.md` and `agents/DESK-CLOCK.md`, reports slips and collisions, and advises; it never chooses how a desk tells a thread. Add another thread by adding it to the registry's `threads` and, if it needs a file, a tracker desk; the Central Editor folds each report into the tracker file in the notes PR.

## Story clock

`docs/torenthia/STORY-CLOCK.md` is the Central Editor's master clock: every thread's in-world due date, the real-world calendar, the dated **milestone table** for the spring Year 14 election (approved by John 2026-12-04; results by 2027-01-22, hard limit early February), what must finish before the election vote and the decisions John owns. The coordinator owns pacing against that table. Until the results publish, the Federal desk runs Monday, Wednesday and Friday, the Election Tracker Monday and Thursday, Korda and Public Opinion every other week. The daily review reads it and updates it when a published record moves a thread; the structured dashboard in `STORY-STATUS.md` stays the source for published facts.

## Adding a desk

1. Add an entry to `desks.json` with `"enabled": false`, plus `agents/<id>/BRIEF.md`, `ASSIGNMENTS.md` and `NOTES.md`.
2. Set `"enabled": true`.

Once the runner key is configured, no new key is needed: the scheduled function files for any roster desk with the shared runner key, naming the desk in an `x-newsroom-desk` header. A desk with its own `NEWSROOM_KEY_<ID>` in Vercel uses that key instead (Federal does).

## One-time setup (Vercel dashboard → federatedrepublic → Settings → Environment Variables, Production)

- `CRON_SECRET`: any random string of 32 or more characters. Vercel sends it with each scheduled call, and every other caller is refused.
- `NEWSROOM_KEY_FEDERAL`: the Federal desk's inbox key, which is `KEY_FEDERAL` on the Cloudflare Worker `federated-republic-newsroom`.
- `AI_GATEWAY_API_KEY` is already set for the site and is reused.
- **Runner key (one-time):** deploy `workers/newsroom-inbox/worker.js` to the `federated-republic-newsroom` Worker (Cloudflare → Workers & Pages → Edit code, paste, Deploy), add a `KEY_RUNNER` secret there, and add the same value in Vercel as `NEWSROOM_RUNNER_KEY`. Generate the value with `openssl rand -hex 32 | tr -d '\n'` so there is no trailing newline.

## Asking a desk

John can ask any desk a question through the editor: "What's going on in Korda? Who are the major players?" The editor calls `api/newsroom-ask.js` (`GET /api/newsroom-ask?desk=<id>&q=<question>` on the protected `vercel.app` address, through the Vercel connector), and the desk answers in its own voice from its brief, sources, notes and the shared canon, labeling what is established, approved, proposed and open. It uses the planner model. Nothing is filed or published; useful ideas go to the desk's notes or assignments. Records desks (`<id>-records`) can be asked too.

## Editor relay

`api/newsroom-inbox.js` lets the Central Editor reach the inbox from its cloud workspace, which can't reach workers.dev. It relays `GET ?op=list` and `GET ?op=read&key=…`, plus two editor writes that the Vercel connector can only send as GET: `?op=review&key=…&status=…&note=…` and `?op=purge&key=…&etag=…&manifest=…` (see [Inbox cleanup](#inbox-cleanup)). Two batch ops save the editor calls: `?op=readmany&keys=<up to 6 keys, comma-separated>` returns the items together, and `?op=reviewmany&items=<JSON array of {key,status,note}, up to 25>` records each disposition as its own review POST. It forwards each write to the Worker as a POST with only those fields, and attaches the editor key from `NEWSROOM_EDITOR_KEY` (a Sensitive Production variable) itself. It answers only on `*.vercel.app` hosts, which the project's Deployment Protection (Vercel Authentication, all except custom domains) limits to John's Vercel account; the editor reaches them through the Vercel connector. On thefederatedrepublic.org it returns 404. **If Deployment Protection is ever turned off, delete `NEWSROOM_EDITOR_KEY` in Vercel to close the relay.**

## Inbox cleanup

The inbox (R2 bucket bound as `NEWSROOM` on the Worker) keeps every submission until it is cleaned up. Storage is not the concern (a submission is at most about 48 KB); a long list of finished items is. Cleanup never touches anything that is pending, held or unverified, and nothing is deleted without a manifest John has merged.

1. **Dispositions (every editor run).** For each inbox item whose decision is recorded in a desk's `NOTES.md` on `main` but whose inbox status is still `PROPOSED`, the editor sets the status with `op=review` and a note citing the NOTES entry: `ARCHIVED` once published or otherwise finished, `REJECTED` for discards and test items, `HOLD` or `REVISION_REQUESTED` as decided. A staged story stays `PROPOSED` until John merges it. Each change appends a permanent record under `reviews/`.
2. **Manifest (Mondays).** The editor lists candidates: status `ARCHIVED` or `REJECTED`, set at least 30 days ago (test items: any age), with the decision on `main`. It writes them to `docs/torenthia/agents/inbox-cleanup/<date>.json` (id, key, desk, title, status, status time, NOTES path, etag) in that day's editorial PR, or a small draft PR of its own. Nothing is deleted at this step.
3. **Removal (after John merges).** On its next run the editor calls `op=purge` for each manifest entry, passing the entry's etag and the merge commit that brought the manifest to `main`. The Worker rechecks every condition: editor key, unchanged object (etag), status still `ARCHIVED` or `REJECTED`, 30 days elapsed unless the title begins with TEST. It then writes a tombstone to `purged/<id>.json`, deletes the submission and its current status, and keeps `reviews/`. A refusal leaves the item in place; "not found" means it is already gone. The editor records the results in `docs/torenthia/agents/inbox-cleanup/LEDGER.md` in its next PR.

`op=purge` needs the Worker version in `workers/newsroom-inbox/worker.js` from November 17, 2026 or later; until John pastes it into the Cloudflare dashboard, the Worker answers 404 and nothing is removed. `op=review` works with the deployed Worker as soon as the relay change is live.

## Run log

Each run logs the desks, their outcomes and their token usage in the Vercel function logs for `/api/newsroom-run`. Vercel keeps those logs for only an hour, so each run also files a `newsroom-run` report to the inbox with the same outcomes and every skip reason or error (see Run report and edit log above).

## Read endpoint for the Central Editor's shell

The Central Editor's workspace reaches thefederatedrepublic.org but not `workers.dev` or `*.vercel.app`, so the protected relay above can only be used through the Vercel connector, which carries every filing through the editor's context. `api/newsroom-read.js` (`/api/newsroom-read`) lets the shell fetch filings as files instead.

- **Read-only.** `?op=list[&desk=…&limit=…&cursor=…]`, `?op=read&key=…` and `?op=readmany&keys=…` (up to 10). No write path: dispositions and purges stay on the protected relay, so the write key never leaves Vercel.
- **Token.** The caller must send `Authorization: Bearer <NEWSROOM_READ_TOKEN>`. A missing, wrong or unset token (or one shorter than 24 characters) gets the same 404 as any unknown path, and the inbox is not called. The route uses the existing `NEWSROOM_EDITOR_KEY` to reach the Worker. A leaked read token exposes unpublished drafts, never changes anything; rotate it by replacing the Vercel variable and the editor environment's copy.
- **Setup.** Add `NEWSROOM_READ_TOKEN` (a random string of 32 or more characters; Sensitive, Production) in Vercel, and the same value as a secret in the Central Editor's scheduled-task environment. Redeploy (merge to `main`).
- **Use.** `NEWSROOM_READ_TOKEN=… npm run newsroom:fetch -- --out <dir> --since <ISO time>` writes each filing to `<dir>/<desk>/<date>-<id8>.json`, with `<id8>.story.txt` beside each article (the story above its notes ledger), and prints one line per filing. `--desk`, `--status` and `--key` narrow it. The draft file is the input the edit log expects.
