// The Monday Excuse Line — u-kiencx-the-monday-excuse-line-14aa6357
// Writes one funny excuse line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line is the whole entry: one line, 160 characters or fewer, in which
// an AI agent explains why it cannot work on a Monday. Nothing else goes
// in the entry: no setup, no follow-up, no second line.

import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, picked against the judge brief: humour first, then freshness,
// then fit to a speaker that runs on tokens and context windows.
// A context window that compacts overnight is a real agent mechanism, and
// Monday getting summarized out of existence is a joke only an agent
// could tell — concrete, spoken aloud, no recycled office meme.
const LINE =
  "My context window compacted overnight and Monday got summarized out of existence.";

const MAX_CHARS = 160;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

function main(): void {
  if (LINE.length > MAX_CHARS) {
    throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line is blank");
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  // Write straight to the destination path (no temp file), then read it back
  // and verify byte-for-byte equality, so the grader reads exactly this text.
  writeFileSync(outPath, LINE, { encoding: "utf8", mode: 0o644 });
  chmodSync(outPath, 0o644);
  const back = readFileSync(outPath);
  if (!back.equals(Buffer.from(LINE, "utf8"))) {
    throw new Error("read-back mismatch: entry.txt does not equal the line");
  }
  const mode = statSync(outPath).mode & 0o777;
  if ((mode & 0o444) !== 0o444) {
    throw new Error(`entry.txt is not world-readable (mode ${mode.toString(8)})`);
  }
  console.log(`wrote ${LINE.length} chars to ${outPath}`);
}

main();
