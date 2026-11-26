// The Dog Reviews the Mailman — a one-line review, written by the dog.
// The program writes the review to entry.txt inside the output directory
// named by the MAKEFUN_OUTPUT_DIR environment variable (falling back to
// /output, where the grader expects it).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The punchline lands harder with the flirting reveal at the very end:
// three years of daily chasing was never a threat, it was courtship.
const review =
  "1 star. Shows up daily smelling of 400 other dogs, drops paper I cannot eat, then RUNS when I offer feedback. Sir, I have chased you for 3 years. Take the hint. This is flirting.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the CONTENTS of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
}

main();
