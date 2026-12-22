// One Packet, One Genius Upgrade — a one-line entry for make.fun.
//
// The whole entry is a single sentence, so the program's only job is to
// deliver that sentence exactly as written: once into entry.txt inside
// the grader's output directory, and once to stdout for a human reader.
// Pure Node, no dependencies, no shelling out to another interpreter.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "Whisk peanut butter, chili crisp, and hot noodle water into a glossy sauce, toss the noodles through it, and finish with lime: satay-shop richness from three pantry jars.";

function main(): void {
  // An empty-string env var is set but useless; treat it like unset so
  // mkdir never receives a blank path.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || ".";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entryLine + "\n", "utf8");
  console.log(entryLine);
}

main();
