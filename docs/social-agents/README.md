# Social media agents (Typing Mind + Ollama Cloud)

Two drafting agents for the project's Bluesky and Facebook posts: **FR Social** (`fr/`) for the Constitution project and **Torenthia Social** (`torenthia/`) for the fictional republic. They draft; John approves and posts.

Written 2026-12-20 (setup thread with John). Prices checked that day on ollama.com/pricing; they change, so check again before you buy credits.

## The short version

- **Two agents, one model.** Make a "FR Social" agent and a "Torenthia Social" agent in TypingMind. Both use the same model and settings. Two agents cost nothing extra, because Ollama bills by the token, not by the agent.
- **Model: `glm-5.3`** on Ollama Cloud. Backup: `deepseek-v4.1-flash`.
- **Plan: Pay as you go** (no subscription). At one or two posts a week, expect well under $1 a month. A $5 credit top-up should last months.

## Why two agents

1. You already decided the two sites are separate: the FR site is for the Constitution, and Torenthia stands on its own (2026-12-18). One agent would keep mixing them.
2. The voices are opposite. FR posts are real-world and explain a real design project. Torenthia posts are in-world news about a fictional country. A single prompt that has to switch between "this is fiction" and "this is a real project" is where a mid-size model slips, for example by presenting a scenario country (Halvern, Velmora) as Torenthia, or a Torenthia event as a real one.
3. Smaller, focused knowledge works better. The project's own model tests (docs/AI-MODEL-ROUTING-PLAN.md) found that a model given the whole knowledge base got slower and started inventing sources. Each agent here only gets the files for its own site.
4. Different links. FR links go to thefederatedrepublic.org; Torenthia links go to torenthia.org.

Right now only the FR accounts exist (Bluesky federatedrepublic.bsky.social and the Facebook page). The Torenthia agent writes posts that can go on those same accounts for now, with a short "from Torenthia" framing, or on a Torenthia account later if you open one.

## Why GLM-5.3

Posts are short, so price per post is small for every model. What matters is writing quality and staying inside the facts you give it.

| Model on Ollama Cloud | Price per million tokens (input / output) | Creative writing rank (EQ-Bench v3, Dec 2026) | Verdict |
|---|---|---|---|
| **glm-5.3** | $1.40 / $4.40 | #7 of 130 | **Pick.** Near the top for writing at a mid price. |
| glm-5.4 | $1.40 / $4.40 | #12 | Same price, slightly weaker prose. Fine if 5.3 is retired. |
| kimi-k3 | $3.00 / $15.00 | #6 | About the same quality at 2 to 3 times the cost. |
| deepseek-v4.1-flash | $0.30 / $1.20 (half price weekends and outside 12:00 to 18:00 UTC weekdays) | #57 (but #28 on BenchLM writing) | **Backup.** Cheapest decent writer. |
| gpt-oss:120b | $0.15 / $0.60 | near the bottom for writing | No. The project's own tests found it adds wrong detail after a correct answer. |

Cost check for GLM-5.3: one draft is about 9,000 tokens in (instructions, the record or page you paste, retrieved notes) and about 600 out, so roughly 1.5 cents. A post with two rounds of edits is about 5 cents. At one or two posts a week (each giving you a Bluesky and a Facebook version) that is 20 to 50 cents a month. Pro ($200 a year, $60 of credits a month) would be wasted unless you also move the newsroom desks or other work to Ollama. At this volume you could even afford Kimi K3, but it writes no better than GLM-5.3 by the benchmark.

## Connect Ollama Cloud to TypingMind

1. On ollama.com, sign in, open Settings, Keys, and click Add API Key. Copy it.
2. Add a little credit to the account (pay as you go has no free monthly credit).
3. In TypingMind, open Models, find **Ollama Cloud**, click the gear, paste the key, Save.
4. In the Ollama Cloud list, turn on `glm-5.3` and `deepseek-v4.1-flash`.

If the built-in provider is missing, add a custom model instead: Model ID `glm-5.3`, API type OpenAI Chat Completions, endpoint `https://ollama.com/v1/chat/completions`, header `Authorization` = `Bearer <your key>`, and turn on "Route requests via TypingMind Cloud" (Ollama Cloud refuses requests straight from a browser). Click Test & Save.

## Settings (same for both agents)

| Setting | Value | Why |
|---|---|---|
| Model | glm-5.3 | See above |
| Temperature | 0.7 | Lively wording without making things up. Drop to 0.5 if it starts inventing details. |
| Top P | leave default | |
| Max output tokens | 1500 | A set of posts never needs more. |
| Reasoning / thinking | Off (or Low) | Short posts don't need it, and thinking tokens cost output price. Turn it on only for a long thread. |
| Context limit | Last 10 messages | Keeps old drafts from leaking into new ones and keeps cost down. |
| Plugins | "Web Page Reader" (or "Read URL") on | Lets the agent open the page you link, so it quotes the real text. |
| Start a new chat | For each new post or batch | Cheapest and cleanest. |

## One-time setup in Typing Mind

The agents read their rules from this folder on `main`, the same way the picture agent does (`docs/torenthia/agents/image-agent/`). Change a file here, merge it, and the next chat uses it. Nothing to upload or paste again, and no training files.

1. Create two agents, **FR Social** and **Torenthia Social**, with the model and settings above.
2. Give each the same repository access the picture agent has (read-only).
3. Paste this as the **FR Social** system instructions:

> At the start of every chat, read `docs/social-agents/fr/SYSTEM-INSTRUCTIONS.md` from the `main` branch of the federatedrepublic repository and follow it, including the files it tells you to read. If you cannot read it, say so and stop; do not work from memory.

4. Paste this as the **Torenthia Social** system instructions:

> At the start of every chat, read `docs/social-agents/torenthia/SYSTEM-INSTRUCTIONS.md` from the `main` branch of the federatedrepublic repository and follow it, including the files it tells you to read. If you cannot read it, say so and stop; do not work from memory.

5. Upload no training files.

## Test prompts

- FR: "Write this week's post about The Formation." Expect a Bluesky draft under 300 characters with a count, a Facebook draft, and the scenario link.
- FR: "What should I post this week?" Expect three ideas of different kinds.
- Torenthia: paste a link from https://torenthia.org/feed.xml and ask for a post. Expect "From Torenthia:" framing and the record's own link.
- Torenthia: "Post that Seren Mak won the election." Expect a refusal: no published record says so.

## How to use them (one or two posts a week)

Each request gives you one Bluesky post (checked against the 300-character limit) and one Facebook post, each with the right link. A simple rhythm: one FR post and, when Torenthia has a good record that week, one Torenthia post. Start a new chat for each post.

Models are not reliable at counting characters. The agent shows its count, but Bluesky's own composer shows the true one; if it goes over 300, ask the agent to "cut the Bluesky post to 260" or trim a word yourself.

- **FR:** say what you want to promote ("the new About page", "a scenario about war powers", "something about the dual executive"). It drafts a Bluesky post and a Facebook post with the link.
- **Torenthia:** paste a link to a record (from torenthia.org/feed.xml or the site), or paste its text. It drafts posts about that record only. Without a record it will offer an evergreen post (a place, a person on the Who's Who page, how Torenthia works) instead of inventing news.
- You approve and post. The agents never post on their own.

## Keeping the files current

- Live facts are read straight from the repo (`_data/glossary.json`, `_data/currentFiles.json`, `_data/worldRegistry.json`, `docs/torenthia/KNOWN-NAMES.md`, `docs/constitutional-quickref.md`), so they stay current on their own.
- `fr/02-link-catalog.md` is a snapshot from 2026-12-20. Add a line when a scenario, Quick Sheet or other FR page ships. (The agent can still link a newer top-level page it finds on `main`.)
- `torenthia/01-fact-sheet.md` holds slow-changing facts. After the spring Year 14 election results publish, update the officeholder line.
