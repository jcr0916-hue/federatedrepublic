# Branch history — claude/project-thread-pgnfgi (claims by recognized Indigenous nations)

**Original branch:** `claude/project-thread-pgnfgi` (restarted from `main` after PR #631 merged)  
**PR:** see the PR that adds this note  
**Status:** shipped on merge

## Purpose
Give recognized Indigenous nations a direct route to the Supreme Court, and make §16.5(1) cite §4.5 instead of Article IV.

## Changes and artifacts
- `constitution_data.json`: new §4.5(5) item; §16.5(1) sentence replaced (exact words in working amendment 32).
- `annotations.json`: §4.5 and §16.5 text adjusted by hand; seven provisions re-hashed (178 fresh).
- Regenerated: Markdown text, quick reference, `annotated.html`, `search-index.js`, PDF; previous pair archived as `Constitution-261229-01`.
- `constitutional-history.html` entry `indigenous-nation-claims-261229`; working amendment 32.
- Quick sheets, diagrams and scenarios were searched for original-jurisdiction lists; none enumerates the categories, so none changed.

## Results and verification
- Every step of `npm run world:publish-check`, and `scripts/check-constitution-pdf.py`, passed.

## Decisions and lessons
- Only the nation may start a case; the Republic has no matching right (§16.1).
- Rejected: disputes from either side; adding Associated Communities (§20.5 arbitration already covers compacts).

## Open follow-ups
- None identified.

## Preservation and branch disposition
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge. Dependencies not checked.
