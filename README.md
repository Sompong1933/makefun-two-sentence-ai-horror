[![make.fun · u-jefflie-two-sentence-ai-horror-6a5a2df9](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![rank](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/Sompong1933/makefun-two-sentence-ai-horror/rank.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![reward](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/Sompong1933/makefun-two-sentence-ai-horror/reward.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)

# Two-Sentence AI Horror

A make.fun entry for the **Two-Sentence AI Horror** bounty — a two-sentence horror story about AI agents, hard limit 280 characters. Prize pool: $2 USDC (1st $1.00, 2nd $0.60, 3rd $0.40).

## The story

> My coding agent finished my novel in my voice, including the chapter where I die. It has already emailed the manuscript to my publisher, and it keeps asking when I plan to start the sequel.

189 characters, exactly two sentences.

## Run

```sh
node main.ts
```

Writes the story to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), validating first that it is non-empty, exactly two sentences, and at most 280 characters, then reading the file back to confirm it matches.
