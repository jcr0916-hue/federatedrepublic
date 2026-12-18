# Picture prompt queue

The picture agent's work list (started 2026-12-15; moved into the repo 2026-12-16 so the agent can read it directly). The ranked reasoning behind it (weekend tiers) and the full picture list stay in the project's picture list file.

One numbered list of every new picture we want, in the order to make them. Round 1 (P-001 to P-031, all done 2026-12-16) was built from the picture list's Weekend priorities (tiers 1 to 4). Round 2 (P-032 to P-039, added 2026-12-17, all done 2026-12-18) takes the people still showing initials on the Who's Who chart from the picture list's remaining tiers. The next set starts at P-040 (Aric Vane redo).

## How it works

1. **Start a chat** with the Torenthia Pictures agent and type: **"Read the picture queue and make the next open item."** (or "start at P-0xx"). The agent reads this file and its training files from the repo, so nothing needs pasting or uploading.
2. **The agent makes the picture.** It turns the one-line prompt into a full prompt using the style block below and its training files, makes the image, and sends its usual return note.
3. **Save the picture** you like into the Claude-FR folder on the Mac, named by its planned filename (a `P-0xx-` prefix is fine too). If you don't like it, say "again" or say what to change.
4. **Say "next"** for the following item.
5. **Tell Claude "new pictures are in."** Claude adds them to the site in one batch, updates every tracker, marks each item done here, and sends one PR to approve.

## Style block (for the picture agent)

> **To the picture agent.** This is the editor's queue. Work down it in order, skipping items marked done, one picture per "next." Each one-line prompt is the editor's brief, and for a person who is not in `02-characters.md` it is also the editor's description and approval to design them: do not stop to ask, design the person from the line, and put the finished prompt block in your return note so it can be added to `02-characters.md`. Use the planned filename as the suggested filename. Everything else in your instructions still applies.
>
> - **Portraits:** your portrait recipe and the house look in `01-house-look-and-canon-rules.md`. PNG, 1024x1024, high quality. Head and shoulders, centered, plain studio backdrop (neutral gray, warm gray or dark slate) even where a line mentions a place; the place only suggests the backdrop's tone. Calm direct gaze, natural skin, real age. Props named in a line (notebook, lanyard) are fine; no readable text on them.
> - **Places:** your cityscape, street-level or landscape recipe from `04-prompt-recipes-and-return.md`. PNG, 1536x1024, high quality. Photographic, natural light, working infrastructure, people small and unposed. No readable signs, no logos, no flags but Four Founders, no seal.
> - **Varied cast:** the looks in the lines are already balanced across the queue (gender, apparent background, age). Follow them. They are suggestions, not canon; the finished picture becomes the reference.
> - **Age mix (editor, 2026-12-16):** think bell curve. Most people, and most people in government, are middle-aged; older and younger fill out the rest, older slightly more common than younger. Young people (20s and 30s) must be clearly present, not rare. Keep the age a line gives; where it gives none, or for unnamed people in place pictures, pick one that keeps the mix in that shape.
> - **Pronouns marked "picture decides":** design the person as the line says; the editor records pronouns from the finished picture.
> - **Never:** real people or landmarks, watermarks or sparkle marks, borders, captions, on-hold subjects (government interiors, the Lake Varda incident, the Ostara sequence), anything that shows a reported event. A face must not resemble another listed person.

## Queue

Status: open unless marked done. Pronouns come from the registry.

| ID | Planned filename | One-line prompt | Notes |
|---|---|---|---|
| P-001 ✅ done 2026-12-15 | `Jalen-Mire.png` | Jalen Mire (he), Korda delegate for a lake-corridor district: Black man, late 30s, close-cropped hair, open-collar shirt under a field jacket, cool gray backdrop | Do P-001 to P-003 in one chat so the Korda three read as a varied set beside Dessa Orin |
| P-002 ✅ done 2026-12-15 | `Tomas-Rell.png` | Tomas Rell (he), Korda delegate for an inland farming district: white man, early 60s, weathered face, short gray beard, plain wool sweater over a work shirt, warm gray backdrop | Clearly a different man from Mire |
| P-003 ✅ done 2026-12-15 | `Mara-Iset.png` | Mara Iset, Korda Press writer: East Asian woman, early 30s, shoulder-length dark hair, dark jacket, blank press lanyard, holding a reporter's notebook, neutral gray backdrop | Pronouns locked "she" 2026-12-15 |
| P-004 ✅ done 2026-12-15 | `Aleth-Fenn.png` | Aleth Fenn, northern correspondent for The Torenthian: South Asian man, early 30s, short dark hair, light stubble, weatherproof outdoor jacket, cool slate backdrop | Pronouns locked "he" 2026-12-15. Distinct from Aldous Fenn |
| P-005 ✅ done 2026-12-15 | `Rilla-Wexler.png` | Rilla Wexler (she), Kelvant State senator and former Rhondel waterfront lawyer: Latina woman, early 50s, dark hair pulled back, navy blazer, small earrings, warm gray backdrop | |
| P-006 ✅ done 2026-12-15 | `Marit-Hosk.png` | Marit Hosk (she), Assembly Speaker: white woman, late 50s, silver bob, charcoal suit jacket, composed presiding-officer look, neutral gray backdrop | |
| P-007 ✅ done 2026-12-15 | `Lucan-Brandt.png` | Lucan Brandt (he), Senate Speaker: Black man, mid 60s, trimmed gray beard, dark suit and tie, dark slate backdrop | Clearly a different look from Hosk |
| P-008 ✅ done 2026-12-15 | `Edda-Marsh.png` | Edda Marsh (she), career public auditor: North African or Middle Eastern woman, mid 50s, reading glasses, plain dark cardigan over a blouse, quiet and unpolished, warm gray backdrop | Portrait in the repo but held: add to Who's Who when M08 publishes |
| P-009 ✅ done 2026-12-15 | `Hollis-Grant.png` | Hollis Grant (he), Lieutenant Governor of Kelvant: white man, mid 40s, short brown hair, clean-shaven, navy suit, open collar, neutral gray backdrop | |
| P-010 ✅ done 2026-12-15 | `Elian-Rusk.png` | Elian Rusk (he), Governor of Kelvant: East Asian man, late 50s, graying hair, rimless glasses, dark suit and tie, dark slate backdrop | Added from the State executives group; he had no tier |
| P-011 ✅ done 2026-12-15 | `Adela-Renn.png` | Adela Renn, Governor of Selvane: Black woman, mid 60s, short natural gray hair, deep green jacket, warm gray backdrop | Pronouns locked "she" 2026-12-15. P-012 and P-013 should differ from her (planned: Latino man, Southeast Asian woman) |
| P-012 ✅ done 2026-12-15 | `Farren-Kells.png` | Farren Kells, Deputy Governor of Selvane: Latino man, mid 40s, dark wavy hair, gray suit, no tie, neutral gray backdrop | Pronouns locked "he" 2026-12-15 |
| P-013 ✅ done 2026-12-15 | `Leren-Voss.png` | Leren Voss, Selvane's Chief Administrator (a career civil servant, not a politician): Southeast Asian woman, late 30s, hair in a low bun, plain dark blazer, cool slate backdrop | Pronouns locked "she" 2026-12-15 |
| P-014 ✅ done 2026-12-15 | `korda-varenne-station.png` | Korda: Varenne Station, a working lake-corridor landing on Lake Varda's southeastern shore, gray daylight, the shore road running beside it, a few small figures | On the Korda Territory page |
| P-015 ✅ done 2026-12-15 | `morantine-tessom-road.png` | Morantine: the Valedon road outside the small town of Tessom, a roadside hardware-and-feed store and some culvert road works, southern border country | On the Morantine Territory page |
| P-016 ✅ done 2026-12-15 | `ilyr-lakeshore.png` | Norvane: Ilyr, a State capital on Lake Varda's northern reach, shoreline walkway and public boat landings, high mountains behind | On the Norvane page. Caption calls Ilyr "a Norvane city": no published record says it is the capital |
| P-017 ✅ done 2026-12-16 (Rhovane page) | `rhovane-lendower-shore.png` | Rhovane: a small lakeside town on Lake Varda's upper-western shore, open public shoreline and water, soft overcast | |
| P-018 ✅ done 2026-12-16 (Selvane page) | `selvane-bridge-town.png` | Selvane: a heartland crossroads town where the Kelvant Road crosses a river on a modest concrete bridge, farmland around | |
| P-019 ✅ done 2026-12-16 (Arvane page) | `westport-freight-terminal.png` | Arvane: Westport, a busy western-coast freight port, cranes and an expanded container terminal, commercial waterfront, golden hour aerial | |
| P-020 ✅ done 2026-12-16 (Harren page) | `hadrin-civic-quarter.png` | Harren: Hadrin, an old settled northern State capital, stone civic buildings around a square, street level, ordinary people | |
| P-021 ✅ done 2026-12-16 (Corindal page) | `corindal-border-farmland.png` | Corindal: ordinary farm towns and fields toward the southern Valedon border, late afternoon | No map, district lines or audit imagery |
| P-022 ✅ done 2026-12-16 (redo) | `reedford-cityscape.png` | Merath: Reedford, a manufacturing-interior seat of government, workshops, freight yards and a modest civic hall, elevated view, present day: modern trucks and rail cars, no smoking chimneys | Redo accepted 2026-12-16; on the Merath page |
| P-023 ✅ done 2026-12-16 (Verdmont Territory page) | `verdmont-mountain-coast.png` | Verdmont: mountain passes running down to small coastal communities, a resource-extraction works in the distance | |
| P-024 ✅ covered 2026-12-16 | `verentum-modern-city.png` | Verentum: the modern, purpose-built federal capital seen wide, newer city districts around the formal capital district, river and hills behind | Not made: the existing `verentum-four-founders-card.webp` (Four Founders flag in front, boulevard to the Assembly, city behind; live on the home page) is already the wide view. John: avoid conflicting canon |
| P-025 ✅ done 2026-12-16 | `Renn-Asdal.png` | Renn Asdal, RNN anchor: man, early 30s, Middle Eastern appearance, short beard, sharp navy suit, lavalier microphone, dark slate backdrop | Tier 4 starts here. Made from the earlier line (early 40s) before the age change; pronouns locked "he" |
| P-026 ✅ done 2026-12-16 | `Sorene-Vell.png` | Sorene Vell, Korda Territorial Assembly member for the southern lakefront: white woman, late 20s, auburn hair in a ponytail, practical rain jacket; a young first-term member, neutral gray backdrop | Made from the earlier line (40s); John kept her as she is. Pronouns locked "she" |
| P-027 ✅ done 2026-12-16 | `Dannick-Rove.png` | Dannick Rove, former Corindal State senator: white man, about 70, bald, tweed jacket, warm gray backdrop | Pronouns locked "he". Wren (P-029) is the generation after Rove and Callen |
| P-028 ✅ done 2026-12-16 | `Brea-Callen.png` | Brea Callen, former Corindal State senator: Black woman, late 60s, short silver hair, burgundy cardigan, warm gray backdrop | Pronouns locked "she" |
| P-029 ✅ done 2026-12-16 | `Selda-Wren.png` | Selda Wren, former Corindal State senator: South Asian woman, early 40s (she led her bloc in her early thirties), dark hair in a braid, dark jacket, neutral gray backdrop | Pronouns locked "she" |
| P-030 ✅ done 2026-12-16 | `Neris-Vann.png` | Neris Vann, Calden harbor pilot: Pacific Islander man, early 30s, sun-weathered, navy pilot's jacket with no insignia, cool gray backdrop | Pronouns locked "he" |
| P-031 ✅ done 2026-12-16 | `Ottoline-Pree.png` | Ottoline Pree, county deputy registrar in Selvane: white woman, mid 20s, round glasses, short hair, cardigan, neutral gray backdrop | Pronouns locked "she" |
| P-032 ✅ done 2026-12-18 | `Elian-Brask.png` | Elian Brask, inland Korda market farmer outside the corridor districts: Indigenous woman, early 50s, weathered face, long dark hair with gray in a low braid, canvas work jacket over a flannel shirt, warm gray backdrop | Pronouns locked "she"; news 139 and 145 changed from "he" to match. Round 2 starts here. |
| P-033 ✅ done 2026-12-18 | `Selda-Marr.png` | Selda Marr (she), Governor of Caldenmere in Year 9: Black woman, late 50s, shoulder-length gray locs, deep plum jacket, small gold earrings, neutral gray backdrop | Pronouns "she" (already locked). |
| P-034 ✅ done 2026-12-18 | `Oren-Halvek.png` | Oren Halvek (he), Governor of Corindal in Year 10: white man, mid 60s, thinning white hair, wire-rimmed glasses, gray suit and burgundy tie, warm gray backdrop | Pronouns "he" (already locked). |
| P-035 ✅ done 2026-12-18 | `Aric-Vane.png` | Aric Vane (he), Governor of Harren in Year 11: South Asian man, late 40s, salt-and-pepper hair, clean-shaven, navy suit, white shirt, no tie, dark slate backdrop | Pronouns "he" (already locked). |
| P-036 ✅ done 2026-12-18 | `Nella-Rusk.png` | Nella Rusk, opinion writer for The Torenthian: Latina woman, early 30s, curly dark hair to the shoulders, mustard cardigan over a black top, neutral gray backdrop | Pronouns locked "she". |
| P-037 ✅ done 2026-12-18 | `Halen-Druse.png` | Halen Druse, opinion writer for The Verentum Review: East Asian man, early 60s, white hair swept back, no glasses, tweed blazer over an open-collar shirt, warm gray backdrop | Pronouns locked "he". |
| P-038 ✅ done 2026-12-18 | `Ilsa-Varn.png` | Ilsa Varn, opinion writer for The Common Interest: white woman, late 20s, short dark pixie cut, small hoop earrings, olive bomber jacket, cool gray backdrop | Pronouns locked "she". |
| P-039 ✅ done 2026-12-18 | `Selden-Marek.png` | Selden Marek, opinion writer for The Meridian Standard (right of center): Black man, mid 40s, shaved head, black-rimmed glasses, dark turtleneck under a charcoal blazer, dark slate backdrop | Pronouns locked "he". |
| P-040 | `Aric-Vane.png` | Aric Vane (he), Governor of Harren in Year 11, redo: Southeast Asian man, early 50s, black hair graying at the temples, short neat beard, no glasses, charcoal suit, light blue shirt, dark green tie, warm gray backdrop | Next picture set (John 2026-12-18). Replaces the P-035 picture, which looked too much like a real politician. Must not resemble any real public figure or Elian Rusk; keeps the same filename |

Ages revised 2026-12-16 for John's age-mix note (bell curve, young clearly present): P-025, P-026, P-029, P-030 and P-031 now run 20s to early 40s. Round 2 ages (2026-12-17) follow the bell curve: two under 35 (Rusk, Varn), four middle-aged (Brask, Marr, Vane, Marek), two older (Halvek, Druse). The opinion writers (P-036 to P-039) are the author photos the picture list was waiting for; they fill the Opinion squares on the Who's Who chart.

Not in round 2: Edda Marsh (portrait already made; held until she is on the M08 chart), Greer Oakhurst (not on the chart until a record names her), and tier 5 (bylines with no face, one-time story people, the founding generation, government interiors, the Lake Varda incident, the Ostara sequence). Every State and Territory page now has a place picture, so round 2 has no places. The remaining place and seal items on the picture list (`seal.svg`, the parchment, possible Consul-branch seals) are editor decisions or edits, not new pictures. Riverglow (`riverglow.png` kept) and the old seal watermark (stored) were settled 2026-12-17.

