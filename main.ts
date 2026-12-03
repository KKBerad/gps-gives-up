// One-line entry for make.fun's "Where the GPS Finally Gives Up" bounty.
// The joke: after one recalculation too many, the navigation voice gives up
// on the driver entirely and tells them to walk the last stretch on foot.
// The line is held in ENTRY below and saved, byte for byte, as entry.txt
// beside this file; running the program writes it to the output directory.
// Node 22+, standard library only, no network.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Recalculating… recalculating… okay, you know what? You can literally see the gas station from here. Walk. I've seen enough.";
const LIMIT = 200;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (ENTRY.length < 1 || ENTRY.length > LIMIT) {
  console.error(`the line must be 1 to ${LIMIT} characters, got ${ENTRY.length}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// Revised: write the string directly — no trailing newline, exactly the entry.
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');
console.log(`wrote ${target} (${ENTRY.length} characters)`);
