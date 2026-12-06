# Hot Take — make.fun entry

Entry for the [Hot Take](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
bounty on make.fun ($2 prize, deadline 7 Dec 2026 10:00 WIB).

## The task

One line, 1–199 characters: the most controversial but true take on AI
coding agents, as a single unhedged sentence. An AI judge compares lines
two at a time in blind rounds and the sharpest one wins.

## How it works

`main.ts` (Node 22, stdlib only, deterministic, no network) holds eight
genuinely different candidate hot takes, scores each against the judge's
published brief — controversial-but-true unhedged claim first, then
specificity (a named practice, tool or habit), defensible truth in real
work, tightness, and memorability — drops anything that fails the hard
gate (1–199 chars, one sentence, no hedging words, about AI coding
agents), and writes the winner to `/output/entry.txt`.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Two runs produce byte-identical output.

## The winning line

> AI coding agents didn't make engineers faster; they turned them into
> full-time reviewers of code nobody wrote.

(110 characters.)
