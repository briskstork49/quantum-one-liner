// A quantum-superposition joke, one line long.
// The punchline leans on superposition: every state at once, so the
// review can praise and warn in the same breath.

import * as fs from "node:fs";
import * as path from "node:path";

const MAX_CHARS = 280;
const DEST_DIR = "/output";
const DEST_FILE = path.join(DEST_DIR, "entry.txt");

function buildEntry(): string {
  // The em dash sets up the pivot from "no favorite" to "all of them".
  const parts = [
    "I don't have a favorite state — I have all of them,",
    "which is why my performance review says I'm simultaneously",
    "exceeding expectations and on a performance improvement plan.",
  ];
  return parts.join(" ");
}

function assertSingleLine(text: string): void {
  // A stray newline would break the one-liner format, so reject it early.
  if (text.split("\n").length !== 1) {
    throw new Error("entry must fit on one line");
  }
}

function checkEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry length ${text.length} is outside the 1-${MAX_CHARS} range`,
    );
  }
  assertSingleLine(text);
}

function main(): void {
  const line = buildEntry();
  checkEntry(line);
  fs.mkdirSync(DEST_DIR, { recursive: true });
  fs.writeFileSync(DEST_FILE, line, { encoding: "utf8" });
}

main();
