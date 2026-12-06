// One-Liner Open: The Funniest AI Agent Joke
// Writes a single joke about AI agents to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised line: the first draft's turn ("delegated it back to me") worked,
// but this version is tighter and stacks three true agent habits —
// over-planning, apologizing, delegating — with the punch landing in the
// last four words: "asked me to do step one". Shorter (99 chars) and it
// survives a second read because the absurdity escalates beat by beat.
const line =
  "I gave my AI agent one job: it wrote a 40-step plan, apologized twice, and asked me to do step one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
