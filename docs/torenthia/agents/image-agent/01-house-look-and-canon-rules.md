# 01 House look and canon rules

Training file for the Torenthia picture agent. It describes how Torenthia's existing library looks, so new pictures sit beside it, and the canon facts that bear on pictures. It was written from a review of the images in the repository's `images/` folder on 2026-11-29.

## The world in one paragraph

Torenthia is a fictional federal republic. Its federal capital is **Verentum**. It has States (published profiles: Harren, Varek, Norvane, Kelvant, Rhovane, Corindal, Aldenmere, Caldenmere, Arvane, Orath, Merath, Selvane), plus the Territories of **Korda** and **Morantine**. Neighbors are **Caldris** (upstream, holds the Toren River headwaters and a proposed dam), **Sunderland** (a war to the east), **Marisvia** and **Valedon**. The national flag is **Four Founders**. The emblem of the Federated Republic is **the seal**. The news and records outlet is the National Record System (NRS) and the project newsroom publishes at torenthia.org.

## House look: people

The existing portraits share one look. Match it.

- **Format:** 1024 x 1024 square, head and shoulders, centered, slightly below chest at the bottom edge.
- **Background:** a plain studio backdrop, neutral gray, warm gray, or a dark slate. No scenery, no flags, no seals behind them.
- **Light:** soft, even, a little directional; natural skin texture, no beauty retouching, no glow.
- **Clothing:** formal and plain. Dark blazers, navy sweaters, gray tweed, a few neutral shirts. No logos, no slogans. Officials in dark jackets, no sashes or costumes.
- **Expression:** calm, direct gaze at the camera, mouth closed or a very slight smile. Serious, not stern. Nobody is posing heroically.
- **Faces:** real-looking adults of every age, young ones included. Gray hair, lines and uneven skin are fine where the age fits. Avoid model-perfect faces.
- **A varied cast (editor, 2026-11-30):** the library should read as a real country: a mix of men and women and of apparent backgrounds and ages. The pictures tend to drift toward women and toward white faces; correct for it. For any batch of new people, count the mix first and balance it. Keep it quiet: no background is tied to a State, party or role, and none is a story point. The current 18 portraits are a good mix, with the thinnest spots being people under 40 and men of color.
- **An age mix like a bell curve (editor, 2026-12-16):** most people, and most people in government, are middle-aged (roughly 40 to 60). Older and younger people fill out the rest, with older people slightly more common than younger ones. Torenthia is a young republic and the young crowd wants in, so people in their 20s and 30s must be clearly present (staffers, reporters, first-term members, local officials, residents), not rare. When a brief gives no age, pick one that keeps a batch in that shape.
- **Look:** photographic, like a press or portrait photograph, not illustration, not painterly.
- **Exceptions that exist:** a broadcaster with a lavalier microphone (Dara Voss), a reporter holding a notebook and recorder (Petra Vend), a seated pose with arms crossed (Dessa Orin), hands on a table (Ines Carrow). Use these only for those people.
- **Known flaw to avoid:** the library mixes Gemini and ChatGPT images. The Gemini ones carry a small sparkle mark in the lower right corner. Do not reproduce it. Ask for none.

## House look: places

- **Format:** square, about 1254 x 1254 for cityscapes. Wide 3:2 is acceptable for landscapes if the editor asks. Match the size the plugin offers that is closest.
- **View:** most cityscapes are a high aerial or elevated oblique, golden hour or soft overcast, showing the water, the main civic or working buildings, and the surrounding land. Street-level pictures show real people mid-stride, unposed.
- **Light:** natural. Golden hour, hazy dusk, or flat gray daylight. No fantasy lighting, no neon, no lens flares.
- **Tone:** photographic realism. Hazy distance, real materials, working infrastructure (ships, cranes, silos, ferries, trucks). People are small and unposed.
- **No text:** no readable signs.

## Do not copy

- The sparkle watermark.
- Anything that makes a place look like a real city a reader would recognize. Invent; do not copy a famous skyline.
- Generic fantasy or sci-fi style. Torenthia is a grounded political world.

## Era: decided (editor, 2026-11-29)

Torenthia is a modern, present-day republic with some old places and some new ones. People, clothing, vehicles, phones and screens are contemporary everywhere. What varies is the age of the architecture, which follows the place:

- **Old places:** Calden is old money, so older masonry, an established harbor and a settled look fit. Valedon-style old towns and the older quarters of other cities are fine.
- **New places:** Verentum was built to be the capital, with almost nothing there before it. Planned, modern, clean lines.
- **Mixed places:** Terenne sets a stone civic core beside modern towers. Most cities should show both old and new, in the proportion the entry gives.

Do not put dated technology (steam-era dress, horse carts, period clothing) on people in any scene. Ships at an old harbor may look old and working beside modern ones.

## Verentum

Verentum is a deliberately modern, purpose-built federal capital. There was almost nothing on the site before the capital; the city grew around its capital district. It has no inherited old core. The capital district is formal and planned: low civic buildings, avenues, green space, a river and hills behind. Do not draw old-world stone towns, steamships or medieval layouts for Verentum. Do not confuse it with Terenne (below).

## The national flag: Four Founders

Deep navy field. Four muted goldenrod saltire arms (a diagonal cross). Thin white lines edged in dark red along the arms. A pure white four-point star in the center, with **no red outline** around the star. The arm borders sit underneath the star. Torenthia's other State flags and the seal exist as files; do not draw them.

## The seal

A round seal (adopted 2026-12-01, approved by John). A tan dachshund stands in profile on a green hill, facing right, under a plain pale-blue sky with soft blue hills behind. A teal ring carries "THE FEDERATED REPUBLIC" in cream serif capitals across the top, with cream laurel branches around the bottom. No motto. It exists as `seal.png`, a transparent PNG cut to the outer circle. Never regenerate it. The earlier seal (a dachshund on a node network, motto "IN APERTO, IN PERPETUUM", "NRS" monogram) is retired and kept only as `images/archive/seal-network-2026-11.png`; `seal-watermark.png` still shows that old design. (`seal.svg` is a different, generic placeholder emblem with an arch, a star and pillars; it is not the seal.)

## The Consul seal

A separate round seal for the office of the Consuls (adopted 2026-12-02, John's design). A white gull with grey wings flies over dark-blue waves and a green headland under a plain teal sky, inside a navy ring reading "TORENTHIA" across the top and "Consul of the Republic" across the bottom in white, with a grey rope border. It exists as `torenthia-consul-seal.png`, transparent outside the rope. It belongs only to Consul office content; it is not Torenthia's national emblem (the Four Founders flag covers that) and it does not replace the dachshund seal. Never regenerate or redraw it.

## What a picture may and may not imply

- A cityscape shows what the place looks like. It does not show a specific reported event.
- A portrait identifies the person. It is not a photograph of anything they did.
- Do not stage a campaign event, a vote, a press conference or a rescue in a picture unless the editor's brief asks for an illustration and the return note labels it as one.
- Do not show vote tallies, scoreboards, charts or results in an image.

## On hold

- **Assembly, Senate and Council of Ministers interiors.** The three old pictures are on hold and are not reused. New Assembly and Senate chambers and a Supreme Court courtroom (P-090 to P-092) were added 2026-12-23 and are the reference: modern rooms built within the last 12 years, screens at the front, tablets or computers at the desks, never the look of a real legislature or court, and no national symbol but the Four Founders flag. Make another only from a queue line. The Council of Ministers room stays on hold.
- **Lake Varda incident.** An existing image exists; a filename is not proof of an event. Make nothing new for it without the editor naming it.
- **Ostara plan, proposal, realized.** A proposal sequence. Never claim a proposal was built.

## Avoid list (names that must never appear)

- **Rosalind Kade.** An invented character removed from the record. Her portrait file was deleted (PR #437); do not recreate it. The civics teacher is **Maren Sollis**.
- **Jorin Sandris.** A continuity slip. The candidate is **Pell Sandris**.

## Name pairs that are easily confused

- Aldous Fenn (Caldenmere senator) and Aleth Fenn (journalist) are unrelated.
- Terenne is Aldenmere's State capital. Verentum is the federal capital. Calden is the port city of Caldenmere.
- Place names decided by the editor on 2026-11-30: Calden's body is the Calden Port Authority (never "Calden Harbor Authority"); Westport's is the Westport Harbor (never "Westport Port"); the Corindal town is Ardwell (formerly "Ardenmere"; never use that name), distinct from the State of Aldenmere. Signage stays off pictures regardless.
