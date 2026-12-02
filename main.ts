// Sell Ice to a Penguin in One Line — entry program.
//
// Writes the pitch line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output when the variable is unset). Node 22, standard
// library only. Deterministic: the same line on every run, with no
// trailing newline, so the output is byte-identical across runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: penguins propose with pebbles, so the sale upgrades the
// traditional gift to a glacier — a ring box, a dance floor and a
// honeymoon suite in one block.
const LINE =
  "She has heard the pebble pitch a hundred times. Offer her a glacier instead: a ring box, a dance floor and a honeymoon suite in a single block, and watch her say yes before you finish waddling.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

// Gate: the entry must be 1-199 characters and not only whitespace.
// This mirrors the sealed scorer exactly: a line outside that range
// is never judged, so fail loudly here instead of shipping it.
if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH) {
  throw new Error(
    `entry line must be ${MIN_LENGTH}-${MAX_LENGTH} characters (gate: 1-199), got ${LINE.length}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file is the line itself, exactly as judged.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
