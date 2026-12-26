import test from "node:test";
import assert from "node:assert/strict";
import { annotatePeople, nameRegex } from "../lib/people.mjs";
import whoswho from "../_data/whoswho.js";

const vael = { id: "tobias-vael", name: "Tobias Vael", line: "Senator for Harren", url: "torenthia-person-tobias-vael.html", portrait: "/Tobias-Vael-face.webp", match: ["Tobias Vael", "Vael"] };
const page = (body) => `<html><head></head><body>${body}</body></html>`;

test("wraps only the first mention, outside headings and links", () => {
  const out = annotatePeople(page(`<h1>Vael speaks</h1><a href="x">Vael</a><p>Senator Tobias Vael said. Vael left.</p>`), [vael]);
  assert.equal((out.match(/def-person/g) || []).length, 1);
  assert.match(out, /<h1>Vael speaks<\/h1>/);
  assert.match(out, /data-link="\/torenthia-person-tobias-vael.html"/);
  assert.match(out, /glossary-pop\.js/);
});

test("a profile does not annotate its own subject", () => {
  const html = page(`<p>Tobias Vael</p>`);
  assert.equal(annotatePeople(html, [vael], "tobias-vael"), html);
});

test("surnames match whole words only", () => {
  assert.equal(nameRegex(vael).test("Vaelor"), false);
  assert.equal(nameRegex(vael).test("Senator Vael,"), true);
});

test("Who's Who data: every place and group is known, profiles have stories", () => {
  assert.ok(whoswho.total > 0);
  for (const p of whoswho.profiles) assert.ok(p.story && p.url && p.line, p.name);
  const placed = whoswho.republic.count + [...whoswho.states, ...whoswho.territories].reduce((n, s) => n + s.count, 0);
  assert.equal(placed, whoswho.total);
  const sandris = whoswho.states.find((s) => s.name === "Aldenmere").national.map((p) => p.name);
  assert.deepEqual(sandris, ["Pell Sandris", "Nadia Sorrel"], "national figures are listed again under their home State");
  assert.ok(!whoswho.profiles.some((p) => p.match.includes("Fenn")), "shared surnames never match alone");
});
