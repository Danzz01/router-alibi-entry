// The Router's Alibi
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Fixed string, fully deterministic: no dates, randomness, or wall-clock values.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry line (110 chars / 114 bytes): the router's alibi for dropping the connection
// during a job interview — reframes the drop as a favor ("a dramatic pause"),
// router voice with personality, worst moment explicit, fresh angle.
// Runner-up: "The microwave asked for the 2.4GHz band at the exact moment of
// your presentation. I caved. It had leftovers." (108 chars).
const ENTRY =
  "I didn\u2019t drop you during your job interview \u2014 I just thought the hiring manager deserved a dramatic pause too.";

// Gate: the entry must be 1–140 characters of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1–140 characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
