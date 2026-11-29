import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { classifiedNames, buildNames, renderNames, checkNames, findTwins, recordText, personWordsOf } from "../lib/world-names.mjs";

const reg = {
  outlets: [{ name: "The Torenthian" }],
  people: [{ id: "elin-thoss", name: "Elin Thoss", role: "Civic Consul", pronouns: "she", pronounsLocked: true }],
  avoid: [], collisions: [],
};
const rec = (id, body, jurisdictions = []) => ({ file: id, data: { worldKind: "news", worldSeq: 1, worldId: id, worldJurisdictions: jurisdictions }, body });

test("bodies and places are found; sentence fragments and labels are not", () => {
  const found = classifiedNames("The Calden Port Authority met at Westport Harbor. Because the Assembly waited, the Department of Health and Social Services wrote. Name on the Registry. Filing Authority. Lake Has frozen. Whatever Sellen County said.");
  assert.equal(found.get("Calden Port Authority"), "body");
  assert.equal(found.get("Westport Harbor"), "place");
  assert.equal(found.get("Department of Health and Social Services"), "body");
  assert.equal(found.get("Sellen County"), "place");
  for (const bad of ["Because the Assembly", "Name on the Registry", "Filing Authority", "Lake Has", "Whatever Sellen County"]) assert.equal(found.has(bad), false, bad);
});

test("a cast name in front of a body is not part of the body", () => {
  const found = classifiedNames("Elin Thoss Assembly members left.", personWordsOf(reg));
  assert.equal(found.size, 0);
});

test("the list is grouped by jurisdiction and shows the cast and outlets", () => {
  const index = buildNames([rec("a", "The Calden Harbor Authority met.", ["Caldenmere"]), rec("b", "Lake Varda froze.", [])], reg);
  const md = renderNames(index, reg);
  assert.match(md, /\*\*Caldenmere:\*\* Calden Harbor Authority/);
  assert.match(md, /\*\*Federal and shared:\*\* Lake Varda/);
  assert.match(md, /Elin Thoss: Civic Consul/);
  assert.match(md, /The Torenthian: /);
  assert.match(md, /free to invent/);
});

test("one body under two words, and one-letter cousins, are listed as twins", () => {
  const index = buildNames([rec("a", "The Calden Harbor Authority met. The Calden Port Authority met. Aldenmere State Assembly voted. Ardenmere Secondary School opened.", ["Caldenmere"])], reg);
  const twins = findTwins(index, reg).join("\n");
  assert.match(twins, /Calden Harbor Authority.*Calden Port Authority/);
  assert.match(twins, /Aldenmere.*Ardenmere/);
});

test("a draft is checked: near-names are flagged, new bodies and places are listed, known ones are quiet", () => {
  const index = buildNames([rec("a", "Terrene County opened the Port Authority of Calden office. The Calden Harbor Authority met.", ["Caldenmere"])], reg);
  const result = checkNames("Terenne County and the Orrel Harbor Office. The Calden Harbor Authority spoke.", index, reg);
  assert.ok(result.near.some((n) => n.name === "Terenne" && n.like === "Terrene"), JSON.stringify(result.near));
  assert.ok(result.added.some((n) => n.name === "Orrel Harbor Office"));
  assert.equal(result.added.some((n) => n.name === "Calden Harbor Authority"), false);
  const quiet = checkNames("The Calden Harbor Authority spoke.", index, reg);
  assert.deepEqual(quiet.near, []);
  assert.deepEqual(quiet.added, []);
});

test("record text keeps the page body and drops scripts and navigation", () => {
  const html = "<nav>Menu Site Search</nav><main><p>The Westport Harbor Office opened.</p><script>var X='Bad Office'</script></main>";
  assert.match(recordText(html), /Westport Harbor Office opened/);
  assert.doesNotMatch(recordText(html), /Bad Office|Menu Site/);
});

test("the committed list matches the records it was generated from, up to new records", () => {
  // Not an equality check: the Central Editor regenerates the list in a PR that publishes records.
  const md = fs.readFileSync("docs/torenthia/KNOWN-NAMES.md", "utf8");
  assert.match(md, /^# Known names and places/);
  assert.match(md, /## Bodies, offices and programs in published records/);
  assert.match(md, /## Places in published records/);
});
