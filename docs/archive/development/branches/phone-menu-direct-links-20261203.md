# Branch history — claude/project-thread-mo5cwk

**Original branch:** `claude/project-thread-mo5cwk`
**PR:** [#472](https://github.com/jcr0916-hue/federatedrepublic/pull/472)
**Status:** proposed (awaiting John)

## Purpose
On phones, the menu showed Scenarios and Torenthia as indented, capitalised, cream-coloured items, so they looked like stray sub-links sitting between the Constitution, Learn and About dropdowns. On desktop they already look like the group labels. John asked for the phone menu to match (2026-12-03).

## Shipped in this PR (on merge)
- `site.css`: top-level direct links in the phone menu (`#site-nav .mobile-menu>a`) now use the same font, size, gold colour, padding and sentence case as the dropdown labels, with no divider line. Sub-links inside the dropdowns are unchanged.
- No change to `_data/navigation.json`; the menu order and items are the same as on desktop.

## Results and verification
Built with Eleventy and checked in an iPhone 13 emulation (Playwright): the Federated Republic menu now reads Constitution, Scenarios, Learn, Torenthia, About as five matching items. The Torenthia site menu was checked and is unaffected.

## Decisions
- The Glossary link under Learn is left alone; a separate thread is replacing the glossary page with pop-up definitions.

## Preservation and branch disposition
Results live on `main` once merged. Branch disposition is pending the rolling cleanup. **Deletion approval:** not granted by this note.
