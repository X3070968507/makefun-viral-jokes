// Viral AI One-Line Jokes — make.fun entry
// Writes a single original one-line joke about AI to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my AI for a joke about AI, so it generated 47 options, picked the safest one, and apologized for the other 46.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
