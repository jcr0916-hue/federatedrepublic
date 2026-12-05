# Branch history — claude/project-thread-68mloy

**Original branch:** `claude/project-thread-68mloy`  
**PR:** not yet opened (see the PR that adds this note)  
**Head commit at handoff:** pending  
**Status:** proposed

## Purpose
John (2026-12-05) asked for a visitor-facing character chart, by State and for the Republic as a whole, then chose "chart plus profiles for key people" and asked for a "person annotator": a name pop-up in articles, like the glossary pop-ups.

## Changes and artifacts
- `_data/worldRegistry.json`: every person gains a `chart` object (`place`, `group`, `line`, optional `home`, `portrait`, `story`). The registry stays the single source; a person without `chart` is not shown. 13 published people added: founding generation (Mira Venn, Edran Vale, Tomas Arven, Sela Oran, Anja Serin, Leva Coren, Ressa Korr; scenario-the-first-twelve-years), Arvane residents from news 134 (Rin Corliss, Sela Hart, Mara Drennan), and Nadia Sorrel, Halden Rews, Renn Asdal.
- `_data/whoswho.js`: derived view (sections, groups, profiles, name-match lists). Fails the build on an unknown place/group or a portrait without its `-face.webp`.
- `torenthia-people.html` (Who's Who, in the Torenthia top menu) and `torenthia-person.html` (paginated: `torenthia-person-<id>.html`, 31 profiles with story and related records).
- `lib/people.mjs`: `personRecords` (records naming the person or bylined by them) and `annotatePeople` (first-mention pop-up). `eleventy.config.mjs` runs the `personAnnotate` transform after `glossaryDefine` on `torenthia/` records, dossiers and profiles.
- `glossary-pop.js`/`.css`: the shared box now shows `data-img` and a "Read their profile" link (`data-link`).
- `images/*-face.webp`: 27 400 px square crops of existing portraits. `scripts/image-inventory.py` recognises `-face` derivatives.
- Trackers: Story Bible (Who's Who rule, Vael = Senator for Harren, Sandris = Aldenmere State Assembly, Rehn from Corindal, new Civic Consul/ministers section), KNOWN-NAMES and IMAGE-INVENTORY regenerated; project picture list updated.
- Tests: `scripts/people.test.mjs` (in `test:world-registry`); `scripts/public-assets.test.mjs` fixture copies `lib/people.mjs`.

## Results and verification
- Passed: `test:world-registry` (18), `check:world-registry`, `test:world-names`, `test:sites`, `test:assets`, `test:optimize-images`, `test:world`, `test:world-meta`, `test:rail`, `test:cross-links`, `test:site-search`, `npm run build`, `check:discovery`, `check-consistency.py`, `check-sites.mjs` (torenthia 513 pages, partition matches).
- Screenshots (desktop and phone) in the project's `pictures/whos-who/` folder.

## Decisions and lessons
- Surname-only matching is used only when no other registry person shares the surname and the surname is not a common word (Sole, Mire, Hale, Vale, Cobb, Pike). Fenn never matches alone.
- Story and line text is visitor-safe: published facts only. Internal planning stays in `role`/`note`.
- Portrait thumbnails use small webp crops, not the 1–2 MB masters.

## Open follow-ups
- Corindal State senators Rove, Callen, Wren (PR #481) added to the chart under Corindal, Government, after #481 merged.
- Many published minor names are still unregistered (for example ministers named in news 043); add them with `chart` as they recur.
- Portraits wanted for profiled people shown with initials: Mara Iset, Jalen Mire, Tomas Rell, Aleth Fenn.

## Preservation and branch disposition
- Results live on `main` after merge. Branch disposition: deleted by the rolling cleanup after the next successful World publishing run; not yet checked.
