// Viral AI One-Line Jokes — make.fun entry (@il1-bam)
//
// The program writes exactly one original one-line joke to /output/entry.txt.
// The text is fixed, so the run is fully deterministic: two runs produce
// byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI wrote me a joke so original that three other AIs had already told it.";

// The gate only accepts a single line of 1–280 characters: refuse loudly
// instead of handing in a file the scorer would reject.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.includes("\n")) {
  throw new Error(`joke must be one line of 1-280 characters, got ${JOKE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, JOKE, "utf8");
chmodSync(outputPath, 0o644);
