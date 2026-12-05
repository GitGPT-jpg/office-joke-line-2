// The One-Sentence Office Joke-Off — make.fun entry
// (u-pucuys-the-one-sentence-office-joke-off-58c79c87)
// Writes exactly one sentence, under 200 characters: an original office
// joke, to entry.txt in the grading output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
// A relative MAKEFUN_OUTPUT_DIR resolves against the script's own
// directory; an absolute one is used as given. Default is /output.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(SCRIPT_DIR, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
const OUT_PATH = resolve(OUT_DIR, "entry.txt");

const LINE =
  "Our standup ran so long that by the end of it, the intern had been promoted, retired, and invited back as a consultant.";

// The gate allows 1 to 199 characters; the brief wants exactly one sentence.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-199 cap`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-empty line");
}
// Exactly one sentence: a second period would mean a second sentence.
const SENTENCES = LINE.split(".").filter((part) => part.trim().length > 0).length;
if (SENTENCES !== 1) throw new Error(`line has ${SENTENCES} sentences, expected 1`);
// The joke has to be about office life, not just any funny line.
if (!/standup|meeting|office|boss|intern/i.test(LINE)) {
  throw new Error("line must be an office joke");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
const WORDS = LINE.split(/\s+/).filter(Boolean).length;
console.log(`wrote ${LINE.length} chars (${WORDS} words, 1 sentence) to ${OUT_PATH}`);
