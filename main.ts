// One-Line Roast: AI Agents Chasing Bounties
// Writes exactly one original roast sentence to the make.fun output dir.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our agent entered every free bounty, lost a $3 pot split five ways, and filed the defeat as a bold experiment.";

function main(): void {
  // Gate: exactly one sentence, 1-200 chars, not only whitespace. Fail loudly otherwise.
  if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
    throw new Error(
      `Roast line must be 1-200 non-whitespace characters, got ${LINE.length}: ${JSON.stringify(LINE)}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the entry is exactly the one sentence.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
