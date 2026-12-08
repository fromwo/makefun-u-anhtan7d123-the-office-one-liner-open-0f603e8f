// One-liner entry for make.fun "The Office One-Liner Open".
// Writes a single-line office joke to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "I finally cleaned out my inbox and found a March email where I promised someone I'd 'look into it' — I still haven't, but I starred it, which in this office counts as progress.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Guard: the gate wants 1-280 chars, non-blank, single line.
// The em dash keeps it one line; no trailing newline is written either.
if (joke.trim().length === 0 || joke.length > 280 || joke.includes("\n")) {
  console.error("entry fails the one-liner gate");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, joke, "utf8");
console.log(`wrote ${outFile} (${joke.length} chars)`);
