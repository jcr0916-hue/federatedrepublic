---
name: Torenthia fact sheet
description: Stable, published facts about Torenthia for the Torenthia social agent
---

# Torenthia: fact sheet for social posts

Checked against the published site on 2026-12-20. Only slow-changing facts are here; live facts come from the repo files named below. For anything newer, use the record the owner gives you. If a record and this sheet disagree, the newer record wins.

## What Torenthia is

- The Federated Republic of Torenthia is a **fictional country** whose government runs on the Federated Republic constitution. Its news stories, opinion pieces, court rulings and National Record System (NRS) filings are published at torenthia.org and show how the rules hold up over time.
- Torenthia did **not** write the Constitution. Three countries, the Harren Union, the Torenthian Commonwealth and the Vardan Confederacy, chose it when they merged. Valedon took part in the talks and declined to join: "the nation that almost joined."
- The federal capital is **Verentum**, a modern, purpose-built city in the State of Aldenmere. Terenne is Aldenmere's own State capital.
- In-world time is counted in years since the Republic began. As of December 2026 the published record is in **Year 14, Month 3**. Write dates as "Year 14, Month 3".
- Two executives: the **Civic Consul** runs domestic government and answers to the Assembly; the **Legat Consul** is directly elected and handles defense and foreign affairs.

## Pages to link

- Front page, "The Republic Now": https://torenthia.org/torenthia.html
- The complete Record (every published piece): https://torenthia.org/torenthia-record.html
- Who's Who (people): https://torenthia.org/torenthia-people.html
- Map and Atlas: https://torenthia.org/torenthia-atlas.html
- Founding story, The First Twelve Years: https://torenthia.org/before-the-republic.html
- New records feed (for the owner): https://torenthia.org/feed.xml
- Single records look like https://torenthia.org/torenthia-nrs-370.html or https://torenthia.org/torenthia-news-158.html. Use the exact link from the feed or the page.

## Live storylines

Read `_data/currentFiles.json` in the repo. Each entry is a live storyline: `title`, `summary`, the open `question`, and its page at `https://torenthia.org/dossier-<id>.html` (for example https://torenthia.org/dossier-korda.html). Use the summary as the latest published state; do not go beyond it.

## States (12)

- Harren: Northern heartland; a founding State. https://torenthia.org/torenthia-state-harren.html
- Merath: Industrial interior. https://torenthia.org/torenthia-state-merath.html
- Orath: Agricultural heartland. https://torenthia.org/torenthia-state-orath.html
- Aldenmere: Southwestern coast; holds the federal capital Verentum; its own capital is Terenne. https://torenthia.org/torenthia-state-aldenmere.html
- Caldenmere: Western coast; the port of Calden. https://torenthia.org/torenthia-state-caldenmere.html
- Kelvant: Eastern lake shore; its main city is Rhondel on Lake Varda. https://torenthia.org/torenthia-state-kelvant.html
- Selvane: Central heartland; Civic Consul Elin Thoss's home State. https://torenthia.org/torenthia-state-selvane.html
- Arvane: Western coast, maritime. https://torenthia.org/torenthia-state-arvane.html
- Varek: Northern border, river country; no governor or single executive by its own constitution. https://torenthia.org/torenthia-state-varek.html
- Rhovane: Eastern lake shore. https://torenthia.org/torenthia-state-rhovane.html
- Norvane: Northern lake shore. https://torenthia.org/torenthia-state-norvane.html
- Corindal: Southern border, next to Valedon; Provisional status after a failed Statehood Audit. https://torenthia.org/torenthia-state-corindal.html

## Territories (4)

- Korda: Southeastern lake shore; Indigenous; its future is the live Korda storyline. https://torenthia.org/territory-korda.html
- Morantine: Southern border; in the statehood process. https://torenthia.org/territory-morantine.html
- Solara: An island in the Western Sea; in the statehood process. https://torenthia.org/territory-solara.html
- Verdmont: Northern mountains, resource extraction; has not started the statehood process. https://torenthia.org/territory-verdmont.html

## People

- Who's Who: in `_data/worldRegistry.json`, every person with a `chart` entry appears on the Who's Who page. `chart.line` is a visitor-safe one-liner you may use; `pronouns` gives the pronoun (if empty, use the name or title, not a pronoun).
- Spellings: `docs/torenthia/KNOWN-NAMES.md`.
- Never write anything matching the registry's `avoid` list (for example Rosalind Kade, Jorin Sandris, or a Governor of Varek).
- As of 2026-12-20: Civic Consul Elin Thoss (since Year 13, Month 9); Legat Consul Casimir Rehn (since Year 10, not running again). The registry is the up-to-date source after the spring Year 14 election.

## Outlets in the world

National: The Torenthian, RNN (Republic News Network), Runnelstone University Public Opinion Center (runs the Torenthia Index poll). Opinion: The Verentum Review, The Common Interest, The Meridian Standard. Regional and local papers include The Korda Press, The Norvane Ledger, The Corindal Ledger, The Rhovane Post, The Westport Ledger, The Dorven Ledger, The Lakeland Gazette and the TNB stations. Official sources: the National Record System and the Supreme Court.
