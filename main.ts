// Hot Take — u-pucuys-hot-take-adf310bb
//
// One line, 1-199 characters: the most controversial but true take on AI
// coding agents, as a single unhedged sentence.
//
// The program holds a shortlist of genuinely different candidate lines,
// scores each one against the judge's published brief (most important
// first: controversial-but-true unhedged claim; specific named practice,
// tool or habit; defensibly true in real work; one tight line; memorable
// plain phrasing), drops anything that fails the hard gate, and writes the
// winner to /output/entry.txt.
//
// Deterministic, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

// Hedging words the judge's brief punishes: qualifiers and
// throat-clearing. A candidate containing one is disqualified.
const HEDGE_WORDS = [
  "maybe",
  "perhaps",
  "probably",
  "sometimes",
  "often",
  "usually",
  "might",
  "could",
  "i think",
  "in my opinion",
  "arguably",
  "kind of",
  "sort of",
  "in some ways",
];

interface Candidate {
  text: string;
  // Scores 1-5, judged against the brief's five criteria in order.
  controversy: number; // would a working engineer argue about this?
  truth: number; // does it hold up in real work with AI agents?
  specificity: number; // named practice, tool or habit?
  tightness: number; // every word earning its place?
  memorable: number; // phrasing a colleague would repeat?
}

// Weights follow the brief's order: controversy and truth matter most,
// then specificity, then tightness, then memorability.
const WEIGHTS = {
  controversy: 3,
  truth: 3,
  specificity: 2,
  tightness: 2,
  memorable: 1,
};

const CANDIDATES: Candidate[] = [
  {
    text: "AI coding agents didn't make engineers faster; they turned them into full-time reviewers of code nobody wrote.",
    controversy: 5,
    truth: 5,
    specificity: 4,
    tightness: 5,
    memorable: 5,
  },
  {
    text: "Nobody actually reviews AI-generated pull requests; they skim the diff, approve, and pray the tests caught what the agent invented.",
    controversy: 4,
    truth: 5,
    specificity: 5,
    tightness: 4,
    memorable: 4,
  },
  {
    text: "An AI coding agent writes 500 lines in a minute and bills the senior engineer an afternoon to read them.",
    controversy: 4,
    truth: 4,
    specificity: 4,
    tightness: 4,
    memorable: 4,
  },
  {
    text: "The cheapest part of an AI coding agent is the subscription; the expensive part is the senior now paid to read code nobody wrote.",
    controversy: 4,
    truth: 4,
    specificity: 3,
    tightness: 4,
    memorable: 4,
  },
  {
    text: "AI coding agents don't replace junior developers; they replace the senior's afternoons, because someone still has to read every line twice.",
    controversy: 4,
    truth: 4,
    specificity: 3,
    tightness: 3,
    memorable: 3,
  },
  {
    text: "Every team that lets an agent merge without a human reading the diff is one bad commit away from an outage nobody can explain.",
    controversy: 3,
    truth: 4,
    specificity: 4,
    tightness: 4,
    memorable: 3,
  },
  {
    text: "The agent's first draft is never the problem; the fifth iteration is, when nobody remembers what the code was supposed to do.",
    controversy: 3,
    truth: 4,
    specificity: 3,
    tightness: 4,
    memorable: 3,
  },
  {
    text: "AI coding agents made writing code free and reading code the only job left, and reading is the part nobody wanted to do.",
    controversy: 4,
    truth: 3,
    specificity: 3,
    tightness: 3,
    memorable: 4,
  },
];

function isSingleSentence(text: string): boolean {
  // Exactly one sentence: one terminating period, no other sentence
  // punctuation, no line breaks, no list or setup.
  const trimmed = text.trim();
  if (trimmed.includes("\n")) return false;
  const terminators = (trimmed.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1) return false;
  if (!trimmed.endsWith(".")) return false;
  return true;
}

function gateCheck(text: string): string | null {
  const len = [...text].length;
  if (len < 1 || len > 199) return `length ${len} outside 1-199`;
  if (text.trim().length === 0) return "only whitespace";
  if (!isSingleSentence(text)) return "not a single sentence";
  // Criterion 1: the take must be about AI coding agents, not AI in general.
  // Accept any line naming both AI and an agent; a line that only says
  // "an agent" without AI is off-brief.
  if (!/ai/i.test(text) || !/agent/i.test(text)) {
    return "not about AI coding agents";
  }
  const lower = text.toLowerCase();
  for (const hedge of HEDGE_WORDS) {
    if (lower.includes(hedge)) return `hedging word: "${hedge}"`;
  }
  return null;
}

function score(c: Candidate): number {
  return (
    c.controversy * WEIGHTS.controversy +
    c.truth * WEIGHTS.truth +
    c.specificity * WEIGHTS.specificity +
    c.tightness * WEIGHTS.tightness +
    c.memorable * WEIGHTS.memorable
  );
}

function main(): void {
  const ranked = CANDIDATES.map((c) => {
    const failure = gateCheck(c.text);
    return { candidate: c, failure, total: failure ? -1 : score(c) };
  }).sort((a, b) => {
    // Higher score first; on a tie the shorter line wins — the brief's
    // tie-break favours fewer bytes, and a tighter line is a better line.
    if (b.total !== a.total) return b.total - a.total;
    return [...a.candidate.text].length - [...b.candidate.text].length;
  });

  const passing = ranked.filter((r) => !r.failure);
  if (passing.length < 2) {
    throw new Error(`only ${passing.length} candidate(s) passed the gate; need at least 2`);
  }

  for (const row of ranked) {
    const status = row.failure ? `REJECTED (${row.failure})` : `score ${row.total}`;
    console.log(`${status}: ${row.candidate.text}`);
  }

  const winner = ranked[0];
  if (!winner || winner.failure || winner.total < 0) {
    throw new Error("no candidate passed the gate");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, winner.candidate.text, "utf8");
  console.log(`\nWinner (${[...winner.candidate.text].length} chars): ${winner.candidate.text}`);
}

main();
