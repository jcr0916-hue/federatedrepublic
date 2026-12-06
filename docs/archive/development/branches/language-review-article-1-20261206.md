# Branch history — claude/project-thread-6cz9j2 (language review, Article I)

**Original branch:** `claude/project-thread-6cz9j2` (from `main` after PR #493 merged)  
**PR:** see the PR that adds this note  
**Status:** shipped

## Purpose
First step of the editor's article-by-article language review of the Constitution (6 December 2026): cut restatements by citing the provision that owns a rule, apply one set of conventions, and change no meaning. The editor approved merging each completed article without a further check, for this review only.

## Changes and artifacts
- `docs/CONSTITUTIONAL-DESIGN-PRINCIPLES.md`: new "Language conventions" section (statute vs law, chamber names, citation form, obligation words, war-power terms). Later articles follow it.
- `constitution_data.json`: §1.3 actor wording aligned with §1.18; §1.4 "required by law" → "required by statute". Working amendment 10 lists old → new.
- `annotations.json`: §1.3 and §1.4 text adjusted; §1.3, §1.4, §1.14, §1.14.a, §1.16.a, §1.18 re-hashed (178 fresh).
- Regenerated: `docs/constitution-current.md`, `docs/constitutional-quickref.md`, `annotated.html`, `search-index.js`, `pdf/constitution-current.pdf`; previous pair archived as `Constitution-261206-04.*`.
- `constitutional-history.html` entry `language-review-article-1-261206`.

## Results and verification
- See the PR's verification section for the commands run and their results.

## Decisions and lessons
- §1.16.a's discrimination list is the document's only restatement of §1.6. The editor kept it: citing §1.6 would add disability, age and economic status to an absolute emergency bar.
- Historical text in `constitutional-history.html` and `annotation-history.json` that quotes the old §1.3 wording was left as a record.
- No quick sheet, diagram or navigator topic quotes the changed Article I wording (checked by search).

## Open follow-ups
- Articles II–XX. Article XIV: keep legislative authorization (§14.2) and a declaration of war (§14.2.a) distinct; Article III should cite §14.2.a. Older "by law" uses in §2.2 and Article XIV, and "paragraph (N)" uses, move to the conventions in their articles.

## Preservation and branch disposition
- **Branch disposition:** pending; delete through the guarded rolling cleanup after merge. The same branch name is reused for the next article after a restart from `main`.
