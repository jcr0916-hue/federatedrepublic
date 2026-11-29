#!/usr/bin/env node
// Known names and places for the World (see lib/world-names.mjs).
//   npm run world:names                       print the list
//   npm run world:names -- --write            write docs/torenthia/KNOWN-NAMES.md
//   npm run world:names -- --check <file>     compare a draft (a text, markdown or html file) with the list
//   npm run world:names -- --check -          read the draft from standard input
// Report only: the check never fails a filing; it prints notes for the editor.
import fs from "node:fs";
import matter from "gray-matter";
import { worldSourceFiles } from "../lib/world-authoring.mjs";
import { loadRegistry } from "../lib/world-registry.mjs";
import { buildNames, renderNames, checkNames, renderCheck, recordText } from "../lib/world-names.mjs";

const args = process.argv.slice(2);
const registry = loadRegistry();

const records = [];
for (const { sourcePath } of worldSourceFiles(".")) {
  const parsed = matter(fs.readFileSync(sourcePath, "utf8"));
  if (!parsed.data.worldKind) continue;
  records.push({ file: sourcePath, data: parsed.data, body: recordText(parsed.content) });
}
const index = buildNames(records, registry);

const checkAt = args.indexOf("--check");
if (checkAt > -1) {
  const target = args[checkAt + 1];
  if (!target) { console.error("Usage: npm run world:names -- --check <file|->"); process.exit(2); }
  const raw = target === "-" ? fs.readFileSync(0, "utf8") : fs.readFileSync(target, "utf8");
  const body = target === "-" || !/<\w+[^>]*>/.test(raw) ? raw : recordText(raw);
  console.log(renderCheck(checkNames(body.replace(/^---[\s\S]*?\n---\n/, ""), index, registry)));
} else {
  const md = renderNames(index, registry) + "\n";
  if (args.includes("--write")) {
    fs.writeFileSync("docs/torenthia/KNOWN-NAMES.md", md);
    console.log(`wrote docs/torenthia/KNOWN-NAMES.md (${md.length} characters, ${index.names.size} bodies and places)`);
  } else process.stdout.write(md);
}
