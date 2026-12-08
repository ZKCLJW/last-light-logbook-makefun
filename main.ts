// Last Light: The Final Logbook — entry program (Node, stdlib only).
// Writes one final logbook entry to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this entry: it is shaped like a real logbook line — date, wind,
// sea state — and its originality sits in two small, specific habits
// rather than a lighthouse metaphor. The keeper oils the lamp and trims
// the wick out of habit on a night no one will light it, and takes the
// logbook itself home: the book outlives the tower. The gulls have
// already learned the dark. The last line lets the sea stop asking,
// so the light going out lands as earned, not announced.
const TEXT =
  "Dec 8, 23:40. Wind NW 6, sea calm. Final entry. I oiled the lamp and trimmed the wick out of habit — no one will light it now. The gulls have already learned the dark and gone quiet over the point. I am taking this book home; the tower keeps the lamp, the oil, the dark. If any ship looks for us tonight, let it know we kept the light until the sea stopped asking.";

const LIMIT = 500;

// Gate: UTF-8 text of 1 to 500 characters, not only whitespace.
function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (!text.trim()) throw new Error("entry.txt must not be only whitespace");
  if (text !== text.trim()) {
    throw new Error("entry.txt must not have leading or trailing whitespace");
  }
  // Rules forbid links and wallet addresses in the text.
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("entry.txt must not contain a link");
  }
  if (/[1-9A-HJ-NP-Za-km-z]{32,44}/.test(text)) {
    throw new Error("entry.txt must not contain a wallet address");
  }
  return points;
}

const points = validate(TEXT);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
