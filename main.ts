// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Cold Side Defense — the pillow's courtroom alibi.
const line =
  "I object: I went flat at 6 a.m. to wake him, and he flipped me to the cold side, whispered 'perfect,' and hired me as his accomplice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
