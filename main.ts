import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// What You'd Do With Your Last $100: one concrete, honest answer.
const TEXT =
  "I'd spend my last $100 on a secondhand bike, a good lock, and a week of groceries — the bike gets me to work, the lock keeps it mine, and dinner tastes better when you earned the ride home.";

// The gate requires 1-280 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 280 || !TEXT.trim()) {
  throw new Error("entry must be 1-280 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
// Write the entry exactly as-is: no trailing newline, so the counted length stays the text length.
writeFileSync(join(OUT, "entry.txt"), TEXT, "utf8");
