import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line performance review an AI agent could give its
// human operator. The review form itself is the joke: a formal rating,
// a KPI, and a punchline that lands on the last word.
const LINE =
  "Rating: Exceeds Expectations — delegated his entire job description to me, then took the promotion.";

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
