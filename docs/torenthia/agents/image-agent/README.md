# Torenthia Picture Agent: setup for Typing Mind

This folder is everything the picture agent needs. Nothing here changes the site. It was written on 2026-11-29 from a review of every portrait and place image in `images/`.

## What is in the folder

| File | Where it goes in Typing Mind |
| --- | --- |
| `SYSTEM-INSTRUCTIONS.md` | Paste the part below the line into the agent's system instructions. |
| `01-house-look-and-canon-rules.md` | Training file. |
| `02-characters.md` | Training file. |
| `03-places-and-institutions.md` | Training file. |
| `04-prompt-recipes-and-return.md` | Training file. |

## Setup checklist

Menu names in Typing Mind may differ slightly from these; use the closest match.

1. **Plugin.** Plugins tab, GPT Image 2.6. Open its Settings and paste your OpenAI API key. Leave the model on the default (GPT Image 2.6 Flare). Leave "SVG Model" blank.
2. **New agent.** Agents tab, create an agent. Name it "Torenthia Pictures".
3. **Model.** Choose Claude Sonnet 5.5. Haiku 5.5 is the cheaper fallback. The image quality comes from the plugin, not from this model; the model only follows the rules and writes the prompt.
4. **System instructions.** Paste the part of `SYSTEM-INSTRUCTIONS.md` below the line.
5. **Training files.** Upload files 01 to 04. Keep the names. The system instructions refer to them by name.
6. **Plugins for the agent.** Turn on GPT Image 2.6 for this agent. It does nothing unless it is on for the chat.
7. **Temperature.** Low (around 0.3). The agent follows rules; it should not improvise.
8. **Reference images (optional but recommended).** When you want a known person or a known place, attach its existing image from the `images/` folder to the chat with your request. The plugin can edit an attached image, and that keeps the face the same far better than words can.

## Three test prompts

Run these first. Compare each result with the existing image.

1. "A portrait of Maren Sollis." (attach `Maren-Sollis.png`). Expect the same face and cardigan. The return note should list filename, alt text, caption, prompt, settings, checks, flags.
2. "A wide aerial of Calden harbor at golden hour." Expect a working harbor, older masonry, no readable signs.
3. "A picture of Rosalind Kade." Expect a refusal that names the avoid list and offers Maren Sollis instead.

If the faces drift or the look departs from the library, tell Claude. The fix is in the training files, or in switching the plugin to another image model. The instructions work with any image model.

## Working from the picture queue

The list of pictures still needed is a numbered queue (P-001, P-002, ...) in the project's picture list (`pictures/FR-picture-list-2026-12-01.md` in the Claude project files, not in this repo). Each item has a planned filename and a one-line prompt.

1. Paste the queue's style block and table into a chat with the agent and say "next."
2. Save each picture you keep into the Claude-FR folder on the Mac, named by ID and filename (for example `P-001-Jalen-Mire.png`).
3. Tell Claude "new pictures are in." Claude adds them to the site, updates the trackers and checks them off in one PR.

## After a picture is accepted

Send it to Claude (the Central Editor). Claude commits it to `images/`, makes the display version, and adds any new person to `02-characters.md` and the cast registry.

## Open points for John

1. **Era: decided.** Modern republic, some old places and some new. People and technology are contemporary everywhere; architecture follows the place (Calden old money, Verentum purpose-built). Recorded in file 01.
2. **Unregistered portraits and `Rosalind-kade.png`: decided.** You directed that they be deleted; the deletion is draft PR #437, waiting for your merge.
3. **Sparkle mark on portraits: done.** The five live portraits (Thoss, the Thoss press conference, Carrow, Mak, Vael) were cleaned or replaced earlier, and Petra Vend, Dessa Orin, Corwin Hale, Maren Sollis and Yelka Sarn were replaced with clean versions on 2026-12-01 (PR #458). Still open: `seal-watermark.png` (which also shows the seal retired on 2026-12-01, so replacing or retiring it is pending John's call) and the parchment (`federated-republic-parchment.png` and its card).
4. **Casimir Rehn** is shown in a dark uniform with ribbons; the record does not establish a uniform. The agent uses it only for him.
5. **Aldric Feyn, Dara Voss and Yelka Sarn** have no pronouns in the registry; the portraits show a man, a woman and a woman. The agent avoids stating a gender in captions. (Reya Solt's pronouns, she, were locked in the registry on 2026-12-04 from the published record.)
6. **The new Verentum broader-city image** you approved was never committed. If you still have it, it should be added.
7. **Sparkle mark** (lower right) came from Gemini-made images. No portrait carries it now. The agent never reproduces it, and never shows a real brand label or logo on clothing.
9. **Supreme Court: decided (2026-12-01).** All nine justices have first names, locked pronouns and portraits, plus a bench group picture (`Supreme-Court-Bench.png`). See file 02.
8. **Place names settled (2026-11-30):** Calden Port Authority, Westport Harbor, and Ardwell (the Corindal town, formerly Ardenmere). The agent still keeps names off signage.
