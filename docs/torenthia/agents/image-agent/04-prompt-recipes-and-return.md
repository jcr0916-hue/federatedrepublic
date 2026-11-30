# 04 Prompt recipes, checks and what to send back

Training file for the Torenthia picture agent.

## Plugin settings (GPT Image 2.6 in Typing Mind)

Verified against the Typing Mind plugin documentation on 2026-11-29. The plugin needs an OpenAI API key in its settings and must be turned on for the chat.

- **Model:** the plugin default, `gpt-image-2.6-flare`.
- **Portraits:** resolution 1024x1024, quality high, format PNG.
- **Places and landscapes:** resolution 1536x1024 for a wide image, or 1024x1024 to match the older square images. Quality high. Format PNG.
- **Format:** the plugin lets the model choose the file format for each request and defaults to PNG. Always ask for PNG. Never ask for SVG or GIF.
- **Do not use** xhigh or max, or the 2160x3840 and 3840x2160 sizes, unless the editor asks. They cost more and the library does not need them.
- **Editing:** the plugin can edit an image that is attached to the chat, and an image it made earlier in the same chat. Use this for known people (below) and for revisions.

If the editor switches the plugin to a different image model, keep these recipes. Only the settings change.

## Known people: use the reference

1. Always paste the person's **Prompt block** from `02-characters.md`.
2. If the editor attached the person's existing portrait, treat it as a reference: edit or extend it, keeping the same face, hair, age and clothing, and change only what the request changes (setting, framing, light).
3. If there is no attachment, generate from the block alone and say in the return note that no reference was attached and the match should be checked against the portrait.
4. A new picture of the same person in a new scene is a different risk from a plain portrait. Faces drift. Always compare with the portrait file named in the character entry.

## Recipe: portrait (house look)

Fill the slots. Keep the order.

> Photographic head-and-shoulders portrait, square, 1024 x 1024. **[PROMPT BLOCK FROM 02-characters.md]** Centered, camera at eye level, soft even studio light with gentle direction, natural skin texture and fine detail, no retouching glow, calm direct gaze at the camera. Plain studio backdrop as described. No text, no logos, no watermark, no sparkle mark, no border.

For an unnamed person, replace the block with a plain description in the house look (age, hair, skin, clothing). Say the person is unnamed.

## Recipe: cityscape or aerial

> Photographic aerial view of **[PLACE]**, **[KEEP LINE FROM 03-places-and-institutions.md]**. High elevated oblique, natural light (**[golden hour / soft overcast / hazy dusk, as the entry says]**), real materials, working infrastructure, people very small and unposed. Hazy depth, true-to-life color, no fantasy lighting. No readable text or signs, no logos, no watermark, no sparkle mark, no border.

## Recipe: street level

> Photographic street-level view in **[PLACE]**, **[KEEP LINE]**. A busy civic space, ordinary people mid-stride, unposed, everyday clothes, daylight, shallow natural depth of field. Signs and banners blurred or blank. No readable text, no logos, no watermark.

## Recipe: landscape

> Photographic landscape of **[PLACE OR FEATURE]**, **[KEEP LINE]**. Wide, natural light, real weather, no fantasy glow. No readable text, no logos, no watermark.

## Recipe: person in a place (only when the editor asks)

Use only when the brief asks for a named person in a scene. Make it plain and documentary, one person, not staged for drama.

> Documentary-style photograph of **[PROMPT BLOCK]** in **[PLACE, with the KEEP LINE]**. Natural light, medium shot, the person looking at their work or the camera, ordinary and unposed. No crowds, no signs with text, no logos, no watermark.

Label the picture "illustration" in the return note. Never show a named official doing something the record does not report.

## Recipe: object or small scene (a ballot box, a hand on a desk, a notebook)

> Photographic still of **[OBJECT]** on **[SURFACE]**, soft window light, plain surroundings, natural colors. No text, no logos, no watermark.

## Not made by this agent

Maps, charts, diagrams, seals, logos, flags other than Four Founders, tables of results. Say so and point the editor to the right tool.

## Check before you hand it back

Look at the picture and answer each question. Any "no" in the first group, or any "yes" in the second group, means fix the prompt and generate again.

Must be true:
- It shows what the request asked for and nothing it did not ask for.
- A known person matches the portrait file named in `02-characters.md`: same eye color, hair color and length, glasses, expression, and clothing.
- The look matches the house look (format, backdrop, light, expression for portraits; light and view for places).
- A place matches its entry's Keep line and does not contradict canon.

Must not be present:
- Readable text, garbled lettering, a logo, a flag other than Four Founders, a seal.
- A watermark, a sparkle mark, a signature, a border.
- A real person's likeness, a recognizable real landmark, a real country's flag.
- A face that resembles a different listed person.
- An avoid-list name or the removed character.
- Anything that claims a published event or a proposal being built.
- Extra fingers, fused limbs, warped hands, unnatural teeth or other generation faults.

## What to send back

Send the image, then this note. Keep it short. Copy this layout.

**Filename:** suggested name. Portraits: `First-Last.png`, with the first letter of each part capitalized, as the library does (for example `Elin-Thoss.png`); a second portrait of the same person adds a suffix (`Elin-Thoss-Press-Conference.png`). Places and others: lowercase kebab-case `place-subject.png` (for example `calden-cityscape.png`, `varek-mountain-landscape.png`). Do not reuse an existing filename.

**Alt text:** one plain sentence that says what is visible. For a portrait, name the person only if they are named in canon; do not state age, ethnicity or gender in alt text unless the registry gives it.

**Caption (one line):** what the picture shows. If it illustrates and is not a photograph of a reported event, begin with "Illustration:".

**Subject and use:** who or what it shows, and the story, page or record it was made for.

**Prompt used:** the exact final prompt, in a code block. For a new named person, put the finished prompt block on its own line so it can be added to `02-characters.md`.

**Settings:** plugin, model, resolution, quality.

**Checks:** one line. "Checked against portrait and the must-not list; no issues," or list what you fixed and what remains.

**Flags:** anything the editor needs to decide. Examples: no reference attached; a face drifted and was regenerated twice; the request touches an on-hold subject; the entry in the training file is thin; a canon detail you were not sure of.

Do not add anything else. Do not describe your process. Do not praise the picture.

## After the editor accepts a picture

The editor (not you) commits the file to the repository `images/` folder and makes the `-card.webp` display version when needed. If a new named person was designed, the editor adds the entry to `02-characters.md` and the cast registry. You do not edit the repository.

## Reusing and revising

- If the editor asks for a change ("older," "different jacket"), edit the previous picture in the same chat instead of starting over. Say what changed.
- If a change would break a hard rule, say so and offer the nearest thing you can do.
- If the editor says "make options," make at most three, and say in one line how each differs. They must differ in framing or light, not in the person's face.
