# Branch history — claude/project-thread-6cz9j2 (language review, Article III)

**Original branch:** `claude/project-thread-6cz9j2` (restarted from `main` after PR #495 merged)  
**PR:** see the PR that adds this note  
**Status:** shipped

## Purpose
Third step of the editor's article-by-article language review (6 December 2026), with two editor decisions: cut §2.2's command paragraph, and cite the declaration of war in Article III. Merged without a further check under the editor's approval for this review.

## Changes and artifacts
- `constitution_data.json`: §2.2 last paragraph removed; §3.5(3) "establishes"; §3.7 cites §14.2 and §14.2.a. Working amendment 12 lists old → new (amendment 11's note updated).
- `annotations.json`: §2.2, §3.5 and §3.7 text adjusted; 28 provisions re-hashed (178 fresh).
- `api/_navigator-topics.js`: military topic adds §3.7; §2.2 label drops "command".
- Regenerated: Markdown text, quick reference, `annotated.html`, `search-index.js`, PDF; previous pair archived.
- `constitutional-history.html` entry `language-review-article-3-261206`.

## Decisions and lessons
- §3.10 "federal law prevails" kept as "law": delegated measures under §3.11 are federal law, so "statute" would narrow it.
- The §3.7 line is a citation, not a new rule; both instruments already pass at the default threshold.

## Open follow-ups
- Articles IV–XX. Article XIV: §14.2.a(1) still calls a declaration "an authorization of military operations under §14.2"; review whether that keeps the two instruments distinct.

## Preservation and branch disposition
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge. The branch name is reused for the next article after a restart from `main`.
