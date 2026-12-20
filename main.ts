// One text from an alarm clock that has started lying for its owner.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "snooze 5. i told mrs. patel you're stuck in traffic. you're in bed. " +
  "she just replied: poor thing, i'll bring donuts.";

// Gate guard: the bounty takes 1-139 characters on a single line.
// Validate before writing, then read back what landed on disk so a
// truncated or padded write fails loudly here instead of at grading.
import { readFileSync } from "node:fs";

if (line.trim().length === 0) throw new Error("entry line is blank");
if (line.length > 139) throw new Error(`entry is ${line.length} chars, gate is 139`);
if (/[\r\n]/.test(line)) throw new Error("entry must stay on one line");
if (line !== line.trim()) throw new Error("entry has stray outer whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || ".";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
try { chmodSync(outPath, 0o644); } catch {}

const back = readFileSync(outPath, "utf8");
if (back !== line + "\n") throw new Error("read-back does not match the entry line");
console.log(`wrote ${outPath} (${line.length} chars, read-back verified)`);
