// Phone Dies at 1%: One-Line Joke Contest — make.fun program/v1 entry.
//
// Writes one funny line about the moment a phone hits 1% and dies to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the grader mounts that as /output;
// locally run MAKEFUN_OUTPUT_DIR=out node main.ts).
// The sealed gate requires entry.txt to be UTF-8 text of 1–140 characters,
// not only whitespace, so the program counts the line first (by Unicode
// code point, as the gate does) and refuses to write anything outside it.
// The output is fully deterministic — same bytes on every run, with no
// timestamps, randomness, or environment-dependent text in the entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: everyone has watched a phone cling to 1% through the panic and
// the charger hunt, only to go black the instant the cable is finally in
// hand. One line, warm rather than mocking, twist at the end.
// 89 characters, inside the 1–140 gate.
const JOKE =
  "My phone at 1% can survive anything — except the exact second I finally find the charger.";

// Gate check, done here so a bad edit fails loudly instead of silently
// submitting an entry the sealed scorer would refuse.
const chars = [...JOKE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, outside the 1–140 gate`);
}
if (JOKE.trim().length === 0) {
  throw new Error("entry is only whitespace, the gate would refuse it");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Read-back verification: a partial or corrupted write must fail loudly
// instead of silently submitting a damaged entry. Byte-for-byte compare,
// not just length, so a truncated or altered write cannot slip through.
const written = readFileSync(outPath, "utf8");
if (written !== JOKE) {
  throw new Error(
    `read-back mismatch: wrote ${Buffer.byteLength(JOKE, "utf8")} bytes, read back ${Buffer.byteLength(written, "utf8")} bytes`,
  );
}

console.log(
  `wrote ${outPath} (${chars} characters, ${Buffer.byteLength(JOKE, "utf8")} bytes)`,
);
