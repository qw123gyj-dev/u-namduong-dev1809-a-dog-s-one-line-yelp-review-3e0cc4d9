// A dog's one-line Yelp review of a bath — single sentence, single line.
//
// The review itself lives in REVIEW below. The rest of this file is a small
// pipeline: pick the output folder, run every rule as its own check, write
// the file, then read it back and confirm the disk copy matches exactly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The bath stole my best mud smell, replaced it with strawberries, and dried me with a towel that tasted like laundry, so one star, I have already rolled in the garden to fix it.";

const MAX_LEN = 200;
const ENDERS = new Set([".", "!", "?"]);

type CheckOutcome = { name: string; ok: boolean; detail: string };

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function isOneLine(text: string): boolean {
  return !text.includes("\n") && !text.includes("\r");
}

function countSentences(text: string): number {
  const hits = text.match(/[.!?]+/g);
  return hits === null ? 0 : hits.length;
}

function hasCleanEdges(text: string): boolean {
  return text.length > 0 && text === text.trim();
}

function endsWithTerminator(text: string): boolean {
  const tail = text.slice(-1);
  return ENDERS.has(tail);
}

function hasNoDoubleSpace(text: string): boolean {
  return !/ {2,}/.test(text) && !/\t/.test(text);
}

function runAllChecks(text: string): CheckOutcome[] {
  const outcomes: CheckOutcome[] = [
    {
      name: "single-line",
      ok: isOneLine(text),
      detail: "no newline or carriage return anywhere in the text",
    },
    {
      name: "single-sentence",
      ok: countSentences(text) === 1,
      detail: `found ${countSentences(text)} sentence terminator group(s), expected 1`,
    },
    {
      name: "length",
      ok: text.length <= MAX_LEN,
      detail: `${text.length} characters, limit ${MAX_LEN}`,
    },
    {
      name: "no-surrounding-whitespace",
      ok: hasCleanEdges(text),
      detail: "first and last characters are not whitespace",
    },
    {
      name: "ends-with-punctuation",
      ok: endsWithTerminator(text),
      detail: `final character is "${text.slice(-1)}"`,
    },
    {
      name: "non-empty",
      ok: text.length > 0,
      detail: "review is not an empty string",
    },
    {
      name: "no-double-space",
      ok: hasNoDoubleSpace(text),
      detail: "no runs of two or more spaces and no tabs inside the text",
    },
  ];
  for (const outcome of outcomes) {
    console.log(`[check] ${outcome.name}: ${outcome.ok ? "pass" : "FAIL"} — ${outcome.detail}`);
  }
  return outcomes;
}

function failIfAnyBad(outcomes: CheckOutcome[]): void {
  const bad = outcomes.filter((o) => !o.ok);
  if (bad.length > 0) {
    throw new Error(`review failed ${bad.length} check(s): ${bad.map((o) => o.name).join(", ")}`);
  }
}

function selfTest(): void {
  // Sanity probe: the helpers must reject an obvious two-sentence draft.
  const probe = "Too wet. Too clean.";
  if (countSentences(probe) !== 2) throw new Error("self-test: sentence counter is broken");
  if (isOneLine("a\nb")) throw new Error("self-test: line check is broken");
  if (endsWithTerminator("no punctuation")) throw new Error("self-test: terminator check is broken");
  if (hasNoDoubleSpace("two  spaces")) throw new Error("self-test: double-space check is broken");
  console.log("[self-test] helpers behave on probe inputs");
}

function main(): void {
  selfTest();
  const outcomes = runAllChecks(REVIEW);
  failIfAnyBad(outcomes);

  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, REVIEW, "utf8");
  console.log(`[write] wrote ${REVIEW.length} characters to ${target}`);

  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== REVIEW) {
    throw new Error("read-back mismatch: file on disk differs from the review");
  }
  const secondPass = runAllChecks(roundTrip);
  failIfAnyBad(secondPass);
  console.log(`[verify] read-back matches exactly (${roundTrip.length} chars, all checks pass)`);
}

main();
