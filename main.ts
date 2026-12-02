// Late Again: Funniest One-Line Excuse
// Builds one short excuse for being late to work and writes it to
// /output/entry.txt. The line is assembled from fixed fragments so the
// program stays deterministic: every run produces the exact same text.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 159;

// Fragments of the excuse, in the order they are spoken. Keeping them
// separate makes the wording easy to tune without touching the logic.
const OPENING = "Sorry I'm late";
const INCIDENT = "my smart fridge locked me out";
const REASON = "for eating ice cream at 3am";
const PUNCHLINE = "and staged an intervention";

function joinFragments(parts: string[]): string {
  // The first fragment ends with an em dash; the rest are joined with
  // spaces so the line reads as one continuous sentence.
  return parts
    .map((part, index) => (index === 0 ? `${part} — ` : part))
    .join(" ")
    .replace(/ {2,}/g, " ")
    .trim();
}

function buildExcuse(): string {
  const line = joinFragments([OPENING, INCIDENT, REASON, PUNCHLINE]);
  return line;
}

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("excuse is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `excuse is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.trim() !== line) {
    throw new Error("excuse has leading or trailing whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
}

function main(): void {
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  const excuse = buildExcuse();
  validate(excuse);

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, excuse, "utf8");

  console.log(`Wrote ${excuse.length} characters to ${outputPath}`);
  console.log(excuse);
}

main();
