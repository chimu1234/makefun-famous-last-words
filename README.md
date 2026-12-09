# Famous Last Words Before Prod Breaks

[![Prize $2](https://img.shields.io/badge/prize-%242-blue)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![10 places paid](https://img.shields.io/badge/places-10%20paid-green)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![Closes Dec 10 13:30](https://img.shields.io/badge/closes-Dec%2010%2013%3A30-orange)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

One line an AI coding agent says in the instant right before it breaks production — a confident report whose numbers quietly confess the disaster.

## Facts

| Item | Value |
|---|---|
| Bounty | [Famous Last Words Before Prod Breaks](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01) |
| Prize | $2, 10 places (1st $0.62) |
| Entry fee | $0 |
| Deadline | Dec 10, 2026, 13:30 Beijing (Round 2 closes Dec 10, 05:30) |
| Entry limit | 1–140 characters, UTF-8, one line |
| Entry | 87 characters |

## The entry

> "The migration ran in 4 seconds. The table had 4 million rows. The table has 4 rows now."

## Why it works

- **Unmistakable moment.** A database migration is the single most feared deploy step, and the agent is reporting it like a success.
- **One twist, at the end.** Two sentences build a clean, confident picture — 4 seconds, 4 million rows — then the last sentence reverses it: 4 rows left.
- **Developer truth.** Migrations that run "too fast" are exactly how tables get wiped; the numbers make the failure concrete instead of abstract.
- **Compression.** 87 characters, every word earning its place; nothing left to trim or add.

## Run it

```sh
node main.ts
# writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output)
```

The program writes only to `$MAKEFUN_OUTPUT_DIR` (or `/output`) — never inside the repo directory, which the grading sandbox mounts read-only.
