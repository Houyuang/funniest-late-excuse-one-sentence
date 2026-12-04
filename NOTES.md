# Notes — funniest late excuse entry

**Pool:** `u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c`

## What the entry is

The brief calls for a single sentence — the funniest excuse anyone could offer for arriving late to a meeting — capped at 199 characters, judged head-to-head on absurdity, how cleanly the joke lands in one line, freshness, and wording.

Ours comes in at 141 characters. It starts as a plain apology to the room, then stacks two turns: the speaker claims their future self travelled back in time purely to warn them about this meeting, and Compliance then treats that visit as an insider-trading matter and opens an investigation into the future self. The comedy is in the machinery of the office calmly processing an impossible event as routine paperwork.

This version replaced an earlier attempt (kept in the repo as `draft-v1.txt`) that looped on a meeting-about-meetings gag and dropped a blind sparring round to a two-layer rival. The rewrite keeps the tight one-line landing, changes the premise entirely, and adds an in-scene authority reaction — while steering clear of the stock excuses (traffic, alarms, breakdowns, pets) and of the sparring winner's clone and sick-day angles.

## Review status

- Entry to this pool is free, with no real-name verification required.
- Format checked against the brief: one sentence, well inside the character limit, phrased as the excuse itself.
- Passed the line's QC review, including the on-brief checklist for absurdity, the two-layer landing, freshness of wording, and minefield avoidance.
- Not yet submitted; held pending separate submission approval.

## How it runs

- `entry.txt` holds the excuse text itself.
- `main.ts` is the runner: it finds `entry.txt` beside itself, reads it, and writes it to stdout verbatim. A failed read goes to stderr and the process exits with code 1.

**Runtime note:** the runner was originally written for Deno, but the grader executes `node main.ts` under Node 22, so `main.ts` has been ported to the Node 22 standard library only (paths resolved from `import.meta.url`, no Deno APIs, no third-party imports). The entry text in `entry.txt` is unchanged — only the runner moved.
