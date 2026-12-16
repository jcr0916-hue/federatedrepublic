# Branch handoff: Korda and Lake Varda likely-voter polls (2026-12-16)

- **Branch:** `claude/project-thread-dn02p7`
- **Purpose:** John asked (2026-12-16) for Runnelstone polls of likely voters on the Korda settlement in each part of Korda and Republic-wide, plus a national Lake Varda poll, posted on the site going into the election.

## Shipped (staged for John's merge)
- `torenthia/news/torenthia-news-159.html` to `-162.html` (worldSeq 206–209): northern corridor (LC-N1 to LC-N3, n 600), rest of Korda (n 800), national Korda (n 1,200, with a directional Kelvant subgroup) and national Lake Varda (same national interviews). Each carries a `worldPoll` block; no approval questions, so the front-page approval stays with news 158.
- Trackers: `_data/worldRegistry.json` (five respondents), `_data/worldPublished.json`, generated `KNOWN-NAMES.md`, `COVERAGE.md` and the status block of `STORY-STATUS.md`; hand-written entries in `STORY-STATUS.md`, `STORY-CLOCK.md` (arc A02, pre-election row 4), `STORY-BIBLE.md`, and the Public Opinion desk's `ASSIGNMENTS.md` and `NOTES.md`.

## Checks run
- `check-polls` PASS (5 polls), `check-world-publishing` PASS, `world-stamp --check`, `check:world-registry`, full `npm run build` OK. The new records appear on the World feed, the Record, the Korda Territory page and the Kelvant State page.

## Decisions and limits
- Kelvant has not voted; its Constitution does not say which body approves a merger (news 148). The national poll's Kelvant subgroup records a preference only (52% statewide vote, 31% Legislature, 6% Governor).
- Statehood comes from audits, not a vote, so the rest-of-Korda poll measures support for the path.
- The figures were set by the author in this thread, consistent with published canon; nothing forecasts a result.

## Branch disposition
Pending: deleted by the rolling cleanup after merge.
