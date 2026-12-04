# Funniest late excuse, in one sentence

This entry offers a single-sentence excuse for turning up late to a meeting, built around an absurd time-travel warning that spirals into a straight-faced compliance investigation.

[![make.fun entry](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/Houyuang/funniest-late-excuse-one-sentence/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/Houyuang/funniest-late-excuse-one-sentence/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)

## How to run

You need Node 22. From this directory, run:

```
node main.ts
```

That is the whole interface: the excuse is printed to stdout exactly as stored, with nothing wrapped around it.

The text itself lives in `entry.txt`. All `main.ts` does is locate that file next to itself, read it, and write its contents out verbatim — if the read fails, it reports the problem on stderr and exits with code 1.
