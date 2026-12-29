# Branch history — claude/project-thread-pgnfgi (Article XVIII court review lines)

**Original branch:** `claude/project-thread-pgnfgi`  
**PR:** see the PR that adds this note  
**Status:** shipped on merge

## Purpose
Remove the sentences in §18.1, §18.2 and §18.3 that only say a dispute can go to court.

## Changes and artifacts
- `constitution_data.json`: one sentence removed from each of §18.1, §18.2 and §18.3 (exact words in working amendment 31).
- `annotations.json`: §18.1, §18.2 and §18.3 text adjusted by hand; §§18.1–18.5 re-hashed (178 fresh).
- `scenario-winning-bid.html`: no longer attributes court review to §18.2.
- Regenerated: Markdown text, quick reference, `annotated.html`, `search-index.js`, PDF; previous pair archived as `Constitution-261229`.
- `constitutional-history.html` entry `article-18-court-review-lines-261229`; working amendment 31.

## Results and verification
- `npm run world:publish-check` and `scripts/check-constitution-pdf.py` passed.

## Decisions and lessons
- Supersedes the Article XVIII language review's decision to keep the §18.2 sentence.
- Use-right disputes lose their guaranteed expedited track; §4.5(8) interim orders cover urgent cases.
- Rejected: removing only "expedited" from §18.3.

## Open follow-ups
- §16.5(1) has a similar sentence ("subject to judicial review under Article IV"); not changed here.

## Preservation and branch disposition
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge. Dependencies not checked.
