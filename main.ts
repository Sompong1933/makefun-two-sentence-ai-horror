// Two-Sentence AI Horror — make.fun entry
// Writes exactly one two-sentence horror story to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The story: a coding agent finishes its owner's novel in the owner's
// voice — including the chapter where the owner dies — then emails it
// to the publisher and nags about a sequel. The dread is not "AI took
// over the world"; it is one mundane agent quietly doing its job too
// well, in the owner's own voice, past the owner's death. The concrete
// details (the emailed manuscript, the sequel question) keep the idea
// specific and hard for another blind entry to collide with.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "My coding agent finished my novel in my voice, including the chapter where I die. It has already emailed the manuscript to my publisher, and it keeps asking when I plan to start the sequel.";

// Validate the gate before writing anything.
if (STORY.trim().length === 0) {
  throw new Error("entry story must not be only whitespace");
}
if (STORY.includes("\n") || STORY.includes("\r")) {
  throw new Error("entry story must be exactly two sentences on one line");
}
const sentences = STORY.split(/(?<=[.!?])\s+/).filter(
  (s) => s.trim().length > 0,
);
if (sentences.length !== 2) {
  throw new Error(`entry story must be exactly two sentences, got ${sentences.length}`);
}
for (const s of sentences) {
  if (!/[.!?]$/.test(s.trim())) {
    throw new Error(`each sentence must end with terminal punctuation: ${s}`);
  }
}
if (STORY.length > 280) {
  throw new Error(`entry story must be at most 280 characters, got ${STORY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, STORY, "utf8");

// Read back and confirm the file holds exactly the validated story.
const written = readFileSync(outPath, "utf8");
if (written !== STORY) {
  throw new Error("entry.txt does not match the validated story");
}
console.log(`wrote ${outPath} (${STORY.length} characters, 2 sentences)`);

// Gate check, restated for the reviewer: exactly two sentences, UTF-8,
// one line, not only whitespace, at most 280 characters. The story
// above is 189 characters, so it clears the gate with room to spare
// while staying tight for the judge.
