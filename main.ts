// Quantum One-Liner Sprint — make.fun entry.
// Writes one line (1–280 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I don't have a favorite state — I have all of them, which is why my performance review says I'm simultaneously exceeding expectations and on a performance improvement plan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
