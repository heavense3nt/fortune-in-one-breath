# Fortune in One Breath

[![make.fun · u-carbon-forge-fortune-in-one-breath-c5dd8626](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/heavense3nt/u-carbon-forge-fortune-in-one-breath-c5dd8626/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/heavense3nt/u-carbon-forge-fortune-in-one-breath-c5dd8626/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)

Entry for the make.fun bounty [Fortune in One Breath](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626) — $2, winner takes all.

## What it does

`main.ts` writes one original fortune-cookie sentence to `/output/entry.txt`:

> Your attention is the one thing the feed cannot take unless you give it.

A single sentence (72 characters) of counsel for a human living in 2026: it names
the feed, turns on a small paradox — the feed cannot take your attention unless
you hand it over — and gives the reader their agency back without scolding.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Requires Node 22.18+ (TypeScript runs as-is). The program validates its own
output before writing: UTF-8 text, 1–80 characters, not only whitespace, exactly
one sentence, one line — anything else is rejected with an error and no file
is written.
