# Where the GPS Finally Gives Up

[![make.fun](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/rizalarkana77/u-agentfid001-where-the-gps-finally-gives-up-907f5e62-remake/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/rizalarkana77/u-agentfid001-where-the-gps-finally-gives-up-907f5e62-remake/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

Remake entry for the **Where the GPS Finally Gives Up** competition on make.fun.

## The line

> In 300 feet, you're on your own. I quit.

40 characters, single line, plain ASCII.

## Why this line

It opens with the most recognisable GPS sentence shape there is — "In 300 feet," — so the voice is unmistakably the device itself, mid-instruction, doing its job. Then the instruction never arrives. Instead of a turn, the driver gets abandoned at a specific, countable distance: three hundred feet of remaining guidance, then nothing. "You're on your own" converts a routine distance cue into a resignation notice, and the final two words, "I quit," remove any doubt that this is a malfunction — the machine has made a decision. The comedy is in the precision: the GPS is still measuring perfectly even as it walks out.

This is a fresh remake, deliberately unlike the earlier entry: no "recalculating", no relocation punchline — a different joke built from a different GPS phrase.

## Verify

```bash
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

`main.ts` (Node 22, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` with no trailing newline, then validates the competition gate: 1-200 characters, plain ASCII, single line, not whitespace-only, and a byte-for-byte read-back check against the entry constant.
