// The One-Sentence Office Joke-Off — make.fun entry.
// Writes this entry's single-sentence office joke to /output/entry.txt.
//
// The joke: what a "quick sync" really is, and why HR preferred the shorter
// name. The humor is in the nested quote: the long, honest name is the one
// that got rejected, which is exactly how office euphemisms are born.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our boss calls it a 'quick sync' because 'a meeting where eight people watch one person read their own slides aloud' tested badly with HR.";

// The sealed scorer accepts only UTF-8 text of 1 to 199 characters, exactly
// one line, and not only white space — so fail loudly here rather than write
// an entry the gate would mark invalid.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line is ${LINE.length} characters, outside 1-199`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
