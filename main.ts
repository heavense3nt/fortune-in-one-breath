// Fortune in One Breath — entry for make.fun
// Writes a single original fortune-cookie sentence for a human living in 2026.
//
// Candidates considered (scored against the judge brief: reads as a fortune,
// wise a week later, memorable rhythm/image, speaks to 2026 life, generous
// counsel rather than a scolding or slogan):
//   1. "The feed never ends, so choose where your one life actually goes."
//      Strong rhythm, but the counsel is generic; "choose where life goes"
//      could be said in any decade.
//   2. "Put the phone down and the world quietly comes back to you."
//      Warm image, but it reads as a scolding ("put the phone down") and the
//      advice is the most common one in the genre.
//   3. "In a year that scrolls too fast, the slowest minute is yours to keep."
//      Very 2026, gentle, good rhythm — but "slowest minute" is a little
//      abstract; the takeaway is softer than the winner's.
//   4. "Your attention is the one thing the feed cannot take unless you give it."
//      WINNER: names the 2026 condition (the feed), turns on a small paradox
//      (cannot take / unless you give), and hands the reader back agency
//      without scolding. Still true a week later; the turn of phrase sticks.
// All four are original lines written for this entry, not copies of known
// fortune-cookie texts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "Your attention is the one thing the feed cannot take unless you give it.";

// Self-check gate: the sealed scorer requires UTF-8 text of 1-80 characters,
// not only whitespace, and a single sentence. Reject anything else.
function isSingleSentence(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  // Exactly one sentence: one terminal punctuation mark, at the very end,
  // and no other sentence-ending punctuation inside.
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) return false;
  if (!/[.!?]$/.test(trimmed)) return false;
  return true;
}

function validate(text: string): void {
  // UTF-8 round-trip: encoding then decoding must reproduce the text exactly.
  const encoded = new TextEncoder().encode(text);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== text) throw new Error("fortune is not valid UTF-8 text");
  const chars = [...text].length; // count code points, as the gate counts characters
  if (chars < 1 || chars > 80) {
    throw new Error(`fortune must be 1-80 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("fortune must not be only whitespace");
  }
  // One line on one paper slip: no line breaks or control characters inside.
  if (/[\r\n\u0000-\u001F\u007F]/.test(text)) {
    throw new Error("fortune must be a single line with no control characters");
  }
  if (!isSingleSentence(text)) {
    throw new Error("fortune must be exactly one sentence");
  }
}

function main(): void {
  validate(FORTUNE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  // Use the env value exactly as given (it may be absolute); never join it
  // with the bot directory.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORTUNE, "utf8");
}

main();
