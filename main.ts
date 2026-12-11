// Your Dog's One-Line Yelp Review of Living With You
// Writes a single-line review (max 199 characters) to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

// Draft review, in the dog's own voice: a verdict up front, one exact
// household complaint, and the reason the dog keeps coming back.
const entry =
  "★★★★☆ Would renew my lease: management asks if I want cheese, eats half \u201cfor quality control,\u201d and calls it sharing \u2014 docked one star, but he warms my blanket in the dryer nightly.";

function validate(text: string): void {
  // Count Unicode code points so the star rating counts as a reader sees it.
  const chars = [...text].length;
  if (chars === 0) throw new Error("entry must not be empty");
  if (chars > MAX_CHARS)
    throw new Error(`entry is ${chars} chars, max is ${MAX_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (text !== text.trim())
    throw new Error("entry must not have leading/trailing whitespace");
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${[...entry].length} chars)`);
