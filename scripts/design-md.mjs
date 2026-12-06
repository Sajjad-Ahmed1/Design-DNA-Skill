#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { designMd } from "./core.mjs";
const args = process.argv.slice(2);
if (!args[0] || args.includes("--help")) {
  console.log("Usage: node scripts/design-md.mjs dna.json [--out DESIGN.md]");
  process.exit(args[0] ? 0 : 1);
}
try {
  const text = designMd(JSON.parse(readFileSync(args[0], "utf8")));
  const oi = args.indexOf("--out");
  if (oi >= 0) {
    if (!args[oi + 1]) throw Error("Missing path after --out");
    writeFileSync(args[oi + 1], text);
    console.log("DESIGN.md written: " + args[oi + 1]);
  } else console.log(text);
} catch (e) { console.error("DESIGN.md export failed: " + e.message); process.exitCode = 1; }
