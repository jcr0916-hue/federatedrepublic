# Branch history — claude/project-thread-tcavyj (social media agents)

**Original branch:** `claude/project-thread-tcavyj`  
**PR:** not yet opened at writing; see the PR that adds this file  
**Head commit at handoff:** pending  
**Status:** proposed

## Purpose
John asked for a social media agent in Typing Mind on Ollama Cloud: model choice with price in mind, settings, training material and instructions, and whether to use one agent for FR and Torenthia or two. He posts one or two times a week on Facebook and Bluesky only, wants one post per platform sized to its limits, with a link where warranted, and asked that the agent read its files from the repo like the picture agent instead of using uploaded training files.

## Changes and artifacts
- `docs/social-agents/README.md`: recommendation, model table, Ollama/Typing Mind connection, settings, paste-once system instructions, test prompts, upkeep.
- `docs/social-agents/fr/`: SYSTEM-INSTRUCTIONS, fact sheet, link catalog (generated from page titles/descriptions on 2026-12-20), examples.
- `docs/social-agents/torenthia/`: SYSTEM-INSTRUCTIONS, fact sheet, examples.
- Live sources the agents read instead of copies: `_data/glossary.json`, `_data/currentFiles.json`, `_data/worldRegistry.json`, `docs/torenthia/KNOWN-NAMES.md`, `docs/constitutional-quickref.md`.
- Pointers: `docs/README.md`; an update line in `docs/torenthia/NEWSROOM-OPERATING-PROPOSAL-20261105.md`.

## Results and verification
- Every URL used in the examples and fact sheets returned HTTP 200 on 2026-12-20. Bluesky example lengths were counted (202 to 246 characters including links).
- Prices from ollama.com/pricing and writing ranks from EQ-Bench Creative Writing v3 and BenchLM, read 2026-12-20. Not tested: the agents themselves in Typing Mind (John to run the test prompts).

## Decisions and lessons
- Two agents, one model (glm-5.3, backup deepseek-v4.1-flash), pay as you go. Reasons are in the README. gpt-oss:120b rejected (weak writer; overextension found in AI-MODEL-ROUTING-PLAN).
- Torenthia agent is barred from story clock, status, planning and desk files so posts cannot leak unpublished plans.
- One vs two agents was a recommendation; John had not confirmed it at writing.

## Open follow-ups
- Add a link-catalog line when FR pages ship; update the Torenthia officeholder line after the spring Year 14 election.

## Preservation and branch disposition
- All results are in the files above on `main` after merge. Branch dependencies: none known (no deployment or automation references); not otherwise checked.
- **Branch disposition:** pending; deleted by the rolling cleanup after merge per BRANCH-LIFECYCLE.md.
