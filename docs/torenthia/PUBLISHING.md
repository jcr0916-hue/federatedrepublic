# Torenthia World Publishing Workflow

This document is the operational guide for adding new Torenthia World content to the Federated Republic project.

The goal of the publishing system is simple:

> Add one well-formed World file, give it accurate metadata, and let the site place it everywhere it belongs automatically.

The system deliberately separates **editorial judgment** from **automation**. Metadata is authoritative. Keyword analysis can suggest likely tags and warn about omissions, but it never silently changes canon.

For downloaded files, use the preview-first [local Republic ingest workflow](../operations/REPUBLIC-INGEST.md). It validates deterministic imports and stops before commit; it never overwrites existing files.

Placement includes the RSS feed (`torenthia.org/feed.xml`, built by `feed.html`): it lists the 50 newest records by their real publication time in `_data/worldPublished.json`, using `worldTitle`, `worldOutlet` and `worldBlurb`. A record's `worldBlurb` is also its page description for search engines and link previews when the page has none of its own (`lib/site-head.mjs`).

---

## 0. Build an AI authoring source packet when using a model

Before asking an AI system to draft or extend a live Torenthia thread, generate a bounded packet from the repository instead of giving the model the whole project or relying on conversational memory:

```bash
npm run world:packet -- --arc korda
```

The packet deterministically assembles:

- the current World and NRS frontiers;
- clocks and structured chronology for the selected arc;
- the matching durable-canon section from `WORLD-STORY-BIBLE.md`;
- the matching live editorial/guardrail section from `WORLD-STORY-STATUS.md`;
- the latest relevant narrative and NRS records, including bounded body excerpts;
- exact current constitutional text referenced by that recent material.

Published World records and constitutional text remain canonical. The packet explicitly labels `WORLD-STORY-STATUS.md` as editorial material because it can contain planning-only outcomes and proposed future beats. An AI draft must not turn those planning notes into already-published facts.

This is the World equivalent of the Constitution Annotator/Navigator source-packet architecture: repository code performs retrieval first; the model receives a small verified evidence bundle and spends its effort on writing and synthesis.

---

## 1. Start with the preview-first authoring helper

Use:

```bash
npm run world:new -- \
  --kind news \
  --date 13.12 \
  --title "..." \
  --blurb "..." \
  --outlet "The Torenthian"
```

Supported kinds:

- `news`
- `nrs`
- `sc`
- `dispatch`

The helper scans the existing World files and calculates:

- the next narrative `worldSeq`, or independent `nrsSeq` for NRS
- the next filename for that record type
- the corresponding `worldId`
- likely arc tags
- likely jurisdiction tags
- likely constitutional provision tags

The first run is **preview-only**. It does not create a file.

At the migration frontier (worldSeq 137; nrsSeq 41), the next generated identifiers begin with:

- narrative sequence: `138`
- NRS sequence: `42` (no new narrative sequence)
- news: `torenthia-news-092.html`
- NRS: `torenthia-nrs-042.html`
- Supreme Court: `torenthia-sc-003.html`

The helper always reads the repository before calculating these values, so future numbers advance automatically.

---

## 2. Review the suggested metadata

Suggestions are advisory.

For example, a title or blurb centered on Korda, the Territory Convention, and §15.5.a may produce suggestions such as:

```text
arcs: ["korda"]
jurisdictions: ["Korda"]
provisions: ["§15.5.a"]
```

Do not accept a suggestion merely because the helper produced it. Confirm that it describes the actual role of the record.

A record may mention Korda without being a core Korda development. A campaign story reacting to Korda, for example, can be tagged to the Korda arc without becoming a core Korda dossier record.

---

## 3. Create the draft

Once the preview looks correct, rerun the same command with:

```bash
--write
```

Example:

```bash
npm run world:new -- \
  --kind news \
  --date 13.12 \
  --title "Convention Committee Opens Freight Review" \
  --blurb "The Joint Committee on Transition Facts begins collecting transport-capacity records from Korda agencies." \
  --outlet "The Torenthian" \
  --arcs korda \
  --jurisdictions Korda \
  --provisions §15.5.a \
  --dossiers korda \
  --related torenthia-nrs-041.html \
  --write
```

The helper creates:

- the next available filename
- the next narrative `worldSeq`, or independent `nrsSeq` for NRS
- standard World front matter
- a minimal HTML shell
- commented metadata suggestions when suggestions were not explicitly accepted

The generated body is a draft shell. Replace it with the finished World content before publication.

The helper refuses to overwrite an existing file.

---

## 4. Metadata fields

Every World record requires:

```yaml
worldKind:
worldDate:
worldTitle:
worldOutlet:
worldBlurb:
worldId:
worldArcs: []
worldJurisdictions: []
worldProvisions: []
worldRelated: []
```

Narrative records require `worldSeq`. NRS records require `nrsSeq` and `nrsId`; historical `worldSeq` values remain optional compatibility metadata.

Additional fields are used when appropriate:

```yaml
worldAuthor:
worldImage:
worldDossiers: []
worldMundane: true
worldSignalIgnore: []
```

`worldTitle`, `worldOutlet`, and `worldBlurb` supply card titles, source labels, and summaries; keep them consistent with the finished body. All four required list fields must be arrays, even when empty. Use a quoted string for dates and an unquoted integer for sequence numbers.

### worldKind

Record family:

- `news`
- `nrs`
- `sc`
- `dispatch`

### worldSeq

Narrative publication sequence for news, dispatch and SC. Existing values remain frozen, including NRS legacy values; the helper allocates above all retained values, preserving historical gaps. New NRS does not allocate this field. Any supplied legacy `worldSeq` must remain globally unique.

`nrsSeq` is an independent positive integer publication sequence. `nrsId` is the document's explicit human-facing reference, such as `NRS-Y13-0705`; both are unique among NRS records. The reference suffix is an opaque registry number, not a date or sequence. Supply `--nrs-id` after editorial review; the helper cannot infer or reserve it.

The combined archive sorts by numeric fictional year/month and optional `worldDay`. Unknown days sort before known days within a month, without assigning a day. Within equal precision, historical `worldSeq` retains interleaving; new independent NRS follows legacy records and uses `nrsSeq`. This deterministic tie-break does not assert cross-stream event timing. Narrative feeds/navigation sort by `worldSeq`; NRS navigation sorts by `nrsSeq`.

### worldDate

Fictional date in quoted `YY.MM` format.

Example:

```yaml
worldDate: "13.12"
```

Month must be `01` through `12`. Optional `worldDay` is a positive integer when explicitly established; old records remain month-only. Month lengths are not inferred.

The authoring helper rejects malformed dates before writing a file.

### worldId

Must match the filename without `.html`.

Example:

```text
torenthia-news-087.html
```

uses:

```yaml
worldId: "torenthia-news-087"
```

### worldArcs

Controls story-thread discovery.

Examples:

```yaml
worldArcs: ["korda"]
```

or:

```yaml
worldArcs: ["korda", "fiscal-equalization"]
```

A tag means the record is meaningfully related to that thread. It does not mean the record is a core dossier event.

### worldJurisdictions

States or Territories meaningfully involved in the record.

Example:

```yaml
worldJurisdictions: ["Korda", "Kelvant"]
```

These tags feed record filtering, jurisdiction-related discovery and the States map: a place lights for 72 hours after a non-mundane record tags it. Use the exact case-sensitive names in `_data/stats.json` (for example, `Korda`, not `korda`). Do not tag incidental mentions.

### worldRecordSystem

Set only on a **State's own routine record entry**: the ordinary returns, schedules and notices a State's records desk files. The value is the State's record system exactly as `_data/recordSystems.json` names it (for example `"Aldenmere State Record"`, `"Caldenmere Registry"`, `"Varek Record System"`).

```yaml
worldOutlet: "Aldenmere State Record"
worldJurisdictions: ["Aldenmere"]
worldRecordSystem: "Aldenmere State Record"
worldMundane: true
```

The publishing check requires, for any record that sets it: `worldKind: nrs`; a system listed in `_data/recordSystems.json`; `worldOutlet` equal to the system; `worldJurisdictions` holding that State and no other place; and `worldMundane: true`. The page header line reads `<Record system> · Year N, Month M · NRS-Y..`; the entry keeps its shared NRS number. Each State profile has one combined feed, "What's happening in <State>" (since 2026-12-07): every record tagged with that State, newest first, up to ten items. State record entries are marked in gold with a "State record" label and take at most four of the ten slots; newspaper, court, dispatch and National Record System items are marked in navy. The feed links to the full place archive and to the State's record system, and the Record page's Source filter lists every system. Territories file to the National Record System under their Compacts, so they do not use this field. On a Territory profile's feed, a routine NRS filing (`worldMundane: true`) that lists the Territory first in `worldJurisdictions` is shown in gold as a "Territory record".

Create a draft with `npm run world:new -- --kind nrs --record-system Aldenmere ...`; it sets the outlet, jurisdiction, system and routine flag.

### worldProvisions

Constitutional provisions materially involved in the piece.

Example:

```yaml
worldProvisions: ["§15.5.a"]
```

The build validates these against `constitution_data.json`.

### worldRelated

Explicit related World records.

Use filenames including `.html`.

Example:

```yaml
worldRelated: ["torenthia-nrs-041.html", "torenthia-news-083.html"]
```

The build rejects references to missing World records.

---

## 5. Core dossier records versus supporting coverage

This distinction is important.

### Supporting coverage

A record related to Korda but not a core step in the Korda constitutional file uses:

```yaml
worldArcs: ["korda"]
```

It will appear in:

- Korda-filtered Record searches
- related World discovery
- other appropriate automatic surfaces

It will **not** enter the curated Korda “Key records” timeline.

### Core dossier record

A record that represents a core step in the active constitutional file uses:

```yaml
worldArcs: ["korda"]
worldDossiers: ["korda"]
```

The dossier tag automatically adds the record to the dossier timeline.

The dossier's **As of** date also advances automatically to the newest core dossier record.

A dossier cannot be assigned unless the same value appears in `worldArcs`. The authoring helper and build validation enforce this rule.

Valid arcs and dossier IDs both come from `_data/currentFiles.json`; arbitrary keywords are rejected by the build. Current active dossier IDs are:

- `korda`
- `lake-varda`
- `fiscal-equalization`
- `argent-ridge`

For the established examples: `torenthia-nrs-041.html` files the committee roster and is core Korda coverage. `torenthia-news-085.html` reports candidate reactions and remains arc-tagged supporting coverage. Core means a material procedural step, official decision, filed evidence, or development needed to understand the constitutional timeline; commentary and reactions generally remain supporting. A seed record remains core even without a dossier tag.

Existing historical dossier records remain preserved in `_data/currentFiles.json` as `seedRecords`. New core records should be added through their own `worldDossiers` metadata rather than by manually editing those arrays.

---

## 6. Ordinary-life / mundane records

Ordinary-world pieces should not be forced into constitutional story arcs merely to make them appear useful.

The working daily cadence is **3–5 NRS records plus one selectively chosen news story**. Most NRS entries should be ordinary administration; only one or two should quietly advance live threads. Routine procurement, staffing and technical filings need no hidden significance. News may use a record from the same day, return to one several days later, or ignore it entirely. Most NRS records should not feel like story beats. This is an editorial cadence, not a requirement to assign fictional days to month-only records.

Mark an intentionally mundane World record with:

```yaml
worldMundane: true
```

The record remains in the complete Record and chronology. Narrative mundane pieces remain in the homepage and Torenthia latest-four feeds. Map activity excludes mundane records. The available `worldHighlights` filter excludes them wherever a template explicitly uses it; the current latest feeds do not. Mundane is not a draft/private flag.

The authoring helper supports:

```bash
--mundane
```

---

## 7. Dispatches

Dispatch filenames use a descriptive slug instead of an incrementing number.

Example:

```bash
npm run world:new -- \
  --kind dispatch \
  --slug "Mara Iset" \
  --date 13.12 \
  --title "..." \
  --blurb "..."
```

This would produce a filename such as:

```text
torenthia-dispatch-mara-iset.html
```

Dispatches still receive the next narrative `worldSeq`, or independent `nrsSeq` for NRS.

---

## 8. Keyword-assisted metadata safety net

Every normal build runs:

```bash
node scripts/check-world-metadata.mjs
```

or equivalently:

```bash
npm run check:world-meta
```

The checker reviews newly published World records after the current automation baseline and looks for strong signals suggesting that metadata may be incomplete.

Examples of warnings:

```text
likely korda coverage, but "korda" is missing from worldArcs
```

```text
"Korda" appears central, but is missing from worldJurisdictions
```

```text
§15.5.a is materially referenced, but is missing from worldProvisions
```

The checker examines:

- title
- blurb
- body text

It uses signals such as known arc names, recurring jurisdiction names, and constitutional references.

These are **warnings only**. The checker does not rewrite metadata and does not decide canon.

---

## 9. Deliberate exceptions

Sometimes a record will repeatedly mention a place, arc, or provision without actually belonging to that metadata category.

Use `worldSignalIgnore` for a specific deliberate exception.

Example:

```yaml
worldSignalIgnore:
  - "arc:korda"
  - "jurisdiction:Korda"
```

Provision suppression is also supported:

```yaml
worldSignalIgnore:
  - "provision:§15.5.a"
```

Use this narrowly. The purpose is to document an intentional exception, not to silence the checker generally.

---

## 10. What becomes automatic after publication

On the next successful build/deployment:

| Surface | Source and behavior |
| --- | --- |
| Homepage and Torenthia Latest | Four latest narrative records (news, dispatch, SC), including mundane pieces; NRS remains in the complete archive. |
| Complete Record | Every World piece; date/sequence ordering and arc, jurisdiction, outlet, and kind filters derive from metadata. |
| Dossiers and Republic Now cards | Frozen `seedRecords` union explicit `worldDossiers`, deduplicated and ordered by date/sequence. As-of is the newest date in this core set, not the newest supporting article. Empty dossier timelines fail validation. |
| Map activity | The States map (Republic at a Glance) has one point per State and Territory. A point is lit for 72 hours after a non-mundane record tagged with that place in `worldJurisdictions` is published, judged in the reader's browser. Publication time comes from `_data/worldPublished.json`. |
| Jurisdiction discovery | Record links filter exact `worldJurisdictions`; State and Territory profiles (Korda, Morantine, Solara, Verdmont) share one combined feed (`_includes/jurisdiction-feed.njk`) of the ten newest tagged records, with at most four routine local filings. A Territory's local (gold) filings are routine NRS entries (`worldMundane: true`) whose first `worldJurisdictions` entry is that Territory. Directory summaries and geographic boundaries are editorial. |
| Related World rails | Explicit `worldRelated` links, reverse links, and shared arcs qualify; direct outgoing links take priority, then newest first, capped at four. The rail also links applicable dossiers, jurisdictions, and provisions and supplies stream-specific previous/next chronology links. |

Lighting uses the real time a record was published, kept in `_data/worldPublished.json` (worldId to timestamp). After adding or ingesting records, run `npm run world:stamp`: it stamps any record missing from the ledger with the time it was first committed (or the current time for an uncommitted file). `npm run check:world-published`, part of `npm run world:publish-check`, fails when a record has no stamp. Mundane records never light a place, so tag `worldJurisdictions` accurately and keep routine filings `worldMundane`. `worldPlaces` no longer drives anything.

Standalone story pages need `{% include "related-world.njk" %}` where the rail should appear; the authoring helper includes it. Copying an old page without the include will not acquire a rail merely by adding metadata.

Do not maintain a second chronological list. Dossier titles, summaries, questions, provisions, and affected-jurisdiction lists in `_data/currentFiles.json`, plus dossier introductory prose and descriptions, remain editorial. A derived date means the timeline is current; it does not certify that the editorial summary has been rewritten. Counts of filtered records derive from the archive; there is no new standalone per-arc analytics dashboard.

---

## 11. Editorial checks before publishing

Before writing or publishing a new World record:

1. Start with the preview-first helper when practical.
2. Read the relevant section of `docs/torenthia/STORY-BIBLE.md`.
3. Check `docs/torenthia/STORY-STATUS.md` for live threads, open questions, and constitutional clocks.
4. Check the latest relevant published World records and their front matter.
5. Check `constitution_data.json` for any constitutional mechanism the story relies on.
6. Search existing names before inventing a new character.
7. Decide the metadata deliberately:
   - `worldArcs`
   - `worldJurisdictions`
   - `worldProvisions`
   - `worldRelated`
   - `worldDossiers`, only for core dossier steps
8. For Korda or Living Crossroads material, confirm whether the piece belongs to real canon or the non-canon interactive track.
9. Confirm that Crossroads-only characters or outcomes have not leaked into real World canon.
10. Replace the generated draft shell with finished content.

In the same publishing change, update the affected operational status entry in `docs/torenthia/STORY-STATUS.md`. Do not recreate the chronological index there; the published front matter is the historical record. Update `docs/torenthia/STORY-BIBLE.md` only when a piece establishes or changes durable canon (institutions, settled geography, enduring character facts, or constitutional-world rules). Routine developments belong in Status. Metadata warnings do not automatically update or certify either document.

---

## 12. Validation commands

Run the complete release check with:

```bash
npm run world:publish-check
```

This runs publishing-guard, World, metadata, authoring, asset, Crossroads, and scenario tests; the guarded build; rendered discovery checks; and constitutional/scenario consistency checks. Any failed step stops the command with a nonzero exit status. `.github/workflows/world-publishing.yml` runs the same command on pull requests and main pushes. Repository branch protection must require **World publishing check** if merges must be prevented until it passes; merely adding a workflow does not enable branch protection.

Every `npm run build` now starts with `check:world-publish`, which blocks helper draft markers, explicit `draft: true` / `worldDraft: true`, missing or blank required text, invalid field types, filename/ID mismatches, nonpositive/duplicate sequences, invalid dates, broken related/provision references, and invalid arc/dossier assignments. Expected World filenames cannot bypass the check by omitting `worldKind`. This is a publication guard, not a private-draft rendering system.

`npm run test:world-publish` exercises these guards. `npm run check:world-publish` runs the lightweight guard without building. The guard cannot determine whether prose is editorially finished after a marker is removed; human review remains required.

Status frontier/date mismatches are warnings. A core record with a sequence beyond the Status frontier also prompts review of its dossier summary/question, Status section, and any durable Bible changes. These reminders neither block publication nor rewrite files. They do not detect every revision to older stories: review those manually. Updating the frontier acknowledges review; it is not proof that the summary is accurate.


From the repository root, install locked dependencies first with `npm ci`.

Normal build:

```bash
npm run build
```

World metadata check:

```bash
npm run check:world-meta
```

Audit the historical archive:

```bash
npm run audit:world-meta
```

World metadata tests:

```bash
npm run test:world-meta
```

World authoring-helper tests:

```bash
npm run test:world-authoring
```

World collection tests:

```bash
npm run test:world
```

Discovery/link checks:

```bash
npm run check:discovery
```

Additional release validation remains:

```bash
npm run test:assets
npm run test:crossroads
python3 scripts/check-consistency.py
python3 scripts/check-constitutional-site.py
python3 scripts/check-scenarios.py
```

---

## 13. Command reference

### News

```bash
npm run world:new -- \
  --kind news \
  --date 13.12 \
  --title "..." \
  --blurb "..." \
  --outlet "The Torenthian"
```

### NRS

```bash
npm run world:new -- \
  --kind nrs \
  --nrs-id NRS-Y13-0706 \
  --date 13.12 \
  --title "..." \
  --blurb "..."
```

Default outlet:

```text
National Record System
```

### Supreme Court

```bash
npm run world:new -- \
  --kind sc \
  --date 13.12 \
  --title "..." \
  --blurb "..."
```

Default outlet:

```text
Supreme Court
```

### Dispatch

```bash
npm run world:new -- \
  --kind dispatch \
  --slug "Name Here" \
  --date 13.12 \
  --title "..." \
  --blurb "..."
```

### Optional accepted metadata

```bash
--author "Petra Vend"
--arcs korda,lake-varda
--jurisdictions Korda,Kelvant
--provisions §15.5.a,§15.4
--dossiers korda
--related torenthia-nrs-041.html,torenthia-news-083.html
--mundane
--write
```

Comma-separated values are accepted for list fields.

---

## 14. Governing rule

Automation should reduce maintenance without replacing editorial judgment.

**Automatic:**

- sequencing
- filename selection
- chronology
- discovery
- dossier inclusion when explicitly marked
- dossier dates
- metadata warnings
- validation

**Human/editorial:**

- canon
- story significance
- which arc genuinely applies
- whether a record is a core dossier step
- constitutional interpretation
- continuity decisions
- character creation
- final prose

That division is intentional.


## 15. Release checklist

- [ ] Read Bible, Status, and the latest relevant records; choose the fictional date without changing established chronology.
- [ ] Preview the helper, review identifiers and tags, then write and finish the HTML. Recheck uniqueness if other work landed meanwhile.
- [ ] Fill every required field; explicitly choose core versus supporting coverage; leave frozen seeds unchanged.
- [ ] Review related links, jurisdiction spelling, provisions, mundane treatment, map placement, images, and the related rail.
- [ ] Update affected Status entries, durable Bible facts when applicable, and editorial dossier summaries/questions if needed.
- [ ] Run `npm run world:publish-check`. Review advisory warnings even when all checks pass.
- [ ] Inspect built Latest, Record, affected dossier, related rail, map activity, and relevant jurisdiction pages. Check supporting articles have not entered core timelines.
- [ ] Run the additional release checks above; inspect `git diff --check` and the final diff for accidental canon or chronology edits.
- [ ] Commit on a working branch, incorporate current main, validate the combined result, and merge/push to main under the project's publishing authorization.
- [ ] Wait for the Vercel Git deployment tied to the exact main commit to reach READY. Check the production alias and affected live pages; record commit SHA, deployment ID, and URL. A successful local build alone is not proof of deployment.

The keyword checker normally examines filenames in the supported World families with `worldSeq > 132`, plus NRS records with `nrsSeq > 41`; `audit:world-meta` includes older records. Its suggestions never add tags, promote a dossier record, advance a constitutional clock, or establish canon. All World HTML at the site root is publishable, including unfinished helper output: do not merge a draft shell.


## 16. Chronology, clocks, and Status

`lib/world-chronology.mjs` combines existing front matter with `_data/worldChronology.json`. No historical day migration is needed. Entries have a stable `id`, `date: {year, month, day?}`, `stream`, `type`, `status`, source record IDs, and optional arcs, jurisdictions, note/consequence, people and offices. Published records are derived automatically rather than copied into a second history database.

Statuses:

- `published`: canonical event already happened; contributes to the frontier.
- `open`: established unresolved process.
- `scheduled`: established future obligation/window.
- `planned`: editorial intention only; never advances the canonical frontier or raises overdue warnings.

`_data/worldClocks.json` records `trigger -> timing -> status -> nextAction`, with stable IDs and source records. Timing supports exact/month-level `deadline`, bounded or named-season `window`, unresolved `relative` duration, `unscheduled`, `none`, and uninstantiated `template`. This accommodates term expirations, nominations and Senate windows once their triggers become canon. `sc-seat-cycle` is instantiated (John, 2026-12-09): founding Court seated Y2 M7; seat classes end Y14 M7 (Mevra, Careth, Aldren), Y18 M7 (Halvath, Vrentis, Corse) and Y22 M7 (Imen, Doran, Norven).

The checker does not convert active days to calendar dates or assign numbered months to spring. It warns about definite crossings only beyond a known endpoint. Remaining inside a bounded window does not warn. A named season without numeric bounds or a relative clock with unresolved calendar conversion produces a separate actionable review warning after its explicit review checkpoint. A month-only proposed date cannot prove passage of a deadline within that same month. No deadline is invented for the conference, redaction petition or Fiscal Equalization.

The initial registry also captures already-published MA (Y14 M5) and Judicial Pool (Y14 M2) reporting deadlines. This is a seeded registry, not an automatic extraction of every obligation from prose. Add further clocks deliberately, with source records and a next action. When a clock is resolved, mark it `published`, record the resolution source, and add a successor clock if appropriate; the system never infers resolution from a story mentioning a topic.

Normal build/publishing and ingest candidate validation check these registries. Authoring previews warn for the proposed date. Invalid dates, duplicate IDs, missing sources and impossible windows fail validation. Unresolved clocks only warn and do not block publishing.

`npm run world:status` validates the frontier and checks the generated clock dashboard in `WORLD-STORY-STATUS.md`. `npm run world:status -- --write` updates only the marked dashboard block; it retains human summaries, questions, planning notes and constraints. Status also acknowledges narrative and NRS sequence frontiers independently. Existing editorial clock prose is retained as human notes; only the structured dashboard and numerical frontier are machine-checked. The Story Bible remains durable canon only.

## 17. Migration and future work

See [stream migration notes](../WORLD-STREAM-MIGRATION.md). Optional `worldPeople` and `worldOffices` accept separate arrays of stable IDs; registry events accept `people` and `offices` too. These are forward-compatible references only, not generated names or verified facts. No current records require them. A future registry must distinguish persistent offices from people and their dated tenures; it can support clickable profile cards and a Government Structure page. No portraits, popups or org charts are implemented.

State constitutional history remains roadmap only: State pages will distinguish actual constitutional text, canonical “How the Framers Tested It” history (roughly 300–500 words, at most 10–12 entries per State, Years 1–12), and explicitly non-canonical hypothetical tests. No history entries are authored in this infrastructure change.
