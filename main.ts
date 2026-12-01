// Last Words at 1 Percent — make.fun entry
// Writes the phone's final one-liner to /output/entry.txt.
// Node.js stdlib only. Deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke, in three beats:
//  1. the setup — a true phone detail: 1% that refuses to die;
//  2. the turn — the phone mistakes survival for immortality;
//  3. the punchline — it dies mid-sentence, mid-word, while saying goodbye.
const SETUP = "I've been at 1% for forty minutes. I think I'm immortal.";
const FAREWELL = "Tell my apps I loved them. Tell my";
const LAST_WORD = "\u2014"; // the battery gives out mid-word

const LINE = `${SETUP} ${FAREWELL}${LAST_WORD}`.trim();

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const text = LINE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} out of range 1-200`);
  }
  if (/\s/.test(text) && text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
}

main();
