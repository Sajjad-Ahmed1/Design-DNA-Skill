import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { designMd, DEFAULT_NEVER } from "../core.mjs";
const sample = JSON.parse(readFileSync(new URL("../../examples/sample-dna.json", import.meta.url), "utf8"));
test("DESIGN.md includes name, color table and fonts", () => {
  const md = designMd(sample);
  assert.match(md, /^# DESIGN\.md — SAJJAD Demo/);
  assert.match(md, /\| `primary` \| `#E66A3A` \|/);
  assert.match(md, /IBM Plex Sans Arabic/);
  assert.match(md, /rtl/);
});
test("DESIGN.md reports text contrast and flags failures", () => {
  assert.match(designMd(sample), /passes 4\.5:1/);
  const low = structuredClone(sample); low.sajjad_extensions.accessibility.text_color = "#15161A";
  assert.match(designMd(low), /FAILS 4\.5:1/);
});
test("DESIGN.md always carries anti-generic rules, custom ones first", () => {
  const d = structuredClone(sample); d.sajjad_extensions.never = ["No stock photos."];
  const md = designMd(d);
  assert.ok(md.indexOf("- No stock photos.") < md.indexOf("- " + DEFAULT_NEVER[0]));
  for (const rule of DEFAULT_NEVER) assert.ok(md.includes(rule));
});
test("DESIGN.md handles a near-empty profile", () => {
  const md = designMd({ meta: { name: "Empty" } });
  assert.match(md, /# DESIGN\.md — Empty/);
  assert.match(md, /## 7\. Never do this/);
});
