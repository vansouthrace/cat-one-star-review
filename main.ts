// One-Star Review, Written by the Cat
// Writes one short one-star review from a house cat to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "One star. He stares at a glowing box, skips my 4pm meeting (dinner), then blames me for the typos. Eviction pending.";

if (entry.length < 1 || entry.length > 130) {
  throw new Error(`Entry must be 1-130 characters, got ${entry.length}.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
// The brief asks for about 20 words: warn (not fail) outside 15-25.
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount < 15 || wordCount > 25) {
  console.warn(`Note: entry is ${wordCount} words (brief says about 20).`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote entry (${entry.length} chars): ${entry}`);
