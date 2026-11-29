# Torenthia as a sister site — plan

**Status:** proposed (draft, awaiting John). No site change ships with this document.
**Origin:** John, 2026-11-28, after the first-time-visitor review: Torenthia becomes its own site on the Torenthia domain, linked from the framework site as "Visit our fictional world," so the world can have its own navigation and design.

## The idea in one paragraph
`thefederatedrepublic.org` stays the framework site: the Constitution, annotations, scenarios, diagrams and quick sheets. A new sister site on `torenthia.org` holds the living world: The Republic Now, The Record, States and Territories, the Atlas, the dossiers, Dispatches and the Living Crossroads. Each site links to the other, and the Torenthia site says on every page that it is a fictional country built on the Federated Republic Constitution.

## Why
- The review found one site doing two jobs. Reference readers and world followers want different front doors, and Torenthia sits behind one of four dropdowns.
- The world needs room for its own voice and design (a newspaper-style front page, the map up front) without disturbing the framework site.
- A "see it in action" link from each tested provision to its records is the strongest tie between the two sites, and the records already cite their provisions.

## Shape: one repository, one pipeline, two sites
The desks, the world checks, the records and the Constitution links all depend on living together, so this is **not** a repository split.

- **One Eleventy build with a `SITE` flag** (`framework` or `torenthia`). Each flagged build emits only its own pages and uses its own navigation, header, footer and canonical domain. A single manifest (generated from front matter and directories) lists which pages belong to which site.
- **Two Vercel projects from the same `main`.** The existing project keeps the framework site and all `api/` functions (newsroom relay, navigator, annotator). A second project builds the Torenthia site on `torenthia.org`. DNS stays on Cloudflare. Authors and desks keep merging PRs exactly as now; one merge deploys both.
- **Links keep working without hand edits.** Authors and desks write root-relative links today (`annotated.html#s4-2a`, `torenthia-nrs-087.html`). A build transform consults the manifest and rewrites any link that crosses sites to the other site's absolute URL. Same-site links are untouched.
- **Redirects.** The framework site redirects each moved path to the same path on `torenthia.org` (list generated from the manifest, permanent). `torenthia.com` redirects to `torenthia.org`.
- **Canonicals, `og:url` and sitemaps** come from the flag. Today 48 root pages and 8 scripts hard-code `thefederatedrepublic.org`.

## What moves
About 14 `torenthia-*` pages plus `atlas.html`, `republic-at-a-glance.html`, `crossroads.html`, the four `dossier-*` pages, the 12 State tests, the 12 State constitutions, and `torenthia/` (147 news, 216 NRS, 2 court, 4 dispatches). The framework site keeps everything else. The site search index is constitution-only, so it is unaffected.

## Phases
1. **On-ramp fixes (safe now, useful on either site).** A "Torenthia in five minutes" page, a one-paragraph explainer for the Year/Month calendar, a glossary of the institutions a newcomer meets, the "Nrs" label corrected to "NRS" and expanded, a clearer Living Crossroads label, and the Kelvant State-map letterbox fixed.
2. **Plumbing, no deploy change.** The `SITE` flag, manifest, link-rewrite transform and per-site canonicals and sitemaps, plus tests. Both outputs build locally and in CI; the live site is unchanged.
3. **The doors.** Torenthia front page and navigation; on the framework site, the "See the Constitution in action: Visit our fictional world" panel, a single nav link replacing the Torenthia dropdown, and "see it in action" links on tested provisions.
4. **Cutover.** Add `torenthia.org` and `torenthia.com` to the second project, switch on the redirects, verify every moved path and a sample of citations, and watch for broken links for a week.

## Risks and how this plan handles them
- **Link rot** (records, annotations, State constitutions, history). Handled by the manifest-driven rewrite, generated redirects, and a cross-site link checker added to `world:publish-check`.
- **Mistaken for a real country.** A persistent "fictional" line in the Torenthia header and footer on every page, linking back to the Constitution.
- **Living Crossroads** is a Torenthia feature, so its API (`/api/crossroads`) ships with the Torenthia project. Settled by John, 2026-11-28; wired in phase 4.
- **Build time and CI.** The check builds both flags; expected to add under a minute.
- **Mid-story timing.** Phase 1 and 2 change nothing readers see on the live site, so the election buildup is not disturbed. Cutover (phase 4) is scheduled for a quiet day.

## Decisions
- **Settled by John:** a separate sister site; the Torenthia domain; the label "Visit our fictional world"; `torenthia.org` as the primary (it pairs with `thefederatedrepublic.org`), with `torenthia.com` redirecting to it (2026-11-28).
- **Settled later the same day:** Living Crossroads and its API belong to the Torenthia site.
- **Cutover done (2026-11-28):** `torenthia.org` is live; `torenthia.com` and `www` redirect to it; the main site is framework-only and sends every old Torenthia address to its new home (#415, #416).
- **Still open:** nothing blocking. The design phase below has no date.

## Next phase: Torenthia's own design
John (2026-11-28): the Torenthia site does not have to share the Federated Republic theme; it should be designed to present the world as well as possible. Not tonight; plan for it. The separate Torenthia build tree is what makes this possible: its own stylesheet, templates and front page, with no effect on the framework site.

Inputs gathered so far (an outside review John shared; he agreed with Claude's reading of it):
- **Take:** onboarding strip explaining the premise before procedural prose; hero cut to two primary paths plus the flag card; one plain-English "what's at stake" line per Republic Now file; a role line for every voice and dispatch author; the strongest hooks higher on the home page; rule links from news items to the clause or quick sheet they turn on (needs the Constitution sync pipeline, same work as "see it in action" links).
- **Not as written:** pinning live consul figures (seat counts, approval) at the top of the home page, which go stale; use a "state of play" strip fed from the record. A merged Atlas-and-States slide-over map is a build, decided in the design phase. Cmd/Ctrl+K search is low priority.
- **Already handled by the split:** the review's complaints about the old combined menu; torenthia.org now has its own header, a fictional-country label and a single link back.

Method when it starts: John describes what the world should feel like to a first-time reader; Claude drafts two or three directions for him to react to; the chosen one is built in the Torenthia tree only.
