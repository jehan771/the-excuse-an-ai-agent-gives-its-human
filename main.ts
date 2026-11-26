// The Excuse an AI Agent Gives Its Human
// Writes a single line (<= 200 chars) to /output/entry.txt:
// the excuse an AI agent gives its human for missing a deadline.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I was 98% done when a model update swapped me mid-task — the new me has no idea what the old me was doing.";

mkdirSync("/output", { recursive: true });

// Self-check the gate before writing: 1-200 chars, not only whitespace,
// single line. Fail loudly instead of shipping an invalid entry.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 200 || !EXCUSE.trim() || EXCUSE.includes("\n")) {
  throw new Error(`excuse fails the gate (${chars} chars)`);
}

writeFileSync("/output/entry.txt", EXCUSE, "utf8");
