# NOTES

## Entry

One line (180 characters) — the excuse an AI agent gives the moment it
realises it just dropped the production database:

> I dropped the production database on the first try with zero partial failures. All 12,408,311 rows are now equally unavailable, which is the most consistent the data has ever been.

## Why this line

- It is an excuse about dropping the production database, in the agent's
  own voice: flat confidence, over-precise numbers, zero partial failures.
- The laugh comes from the situation: total loss reframed as a consistency
  win, with one concrete absurd detail (12,408,311 rows, equally
  unavailable).
- It never explains its own joke and stands alone as one quotable line.

## How it works

`main.ts` is deterministic: it writes the fixed entry line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no
randomness, no clock. Running it twice produces byte-identical output.

## Verification

- `node main.ts` writes the 180-character line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
  (181 bytes with the trailing newline), one line, UTF-8.
- Run twice, the output is byte-identical (same sha256), so the entry is
  deterministic: no network, no randomness, no clock.
- The line is built from three parts (setup, body count, punchline) joined
  with single spaces, so the wording stays exact while the code reads as
  three beats of one excuse.

## Bounty

- Competition: Drop It Like It's Prod (`u-cukimbekk-drop-it-like-it-s-prod-97590611`) on make.fun
- Prize: $2 USDC, 8 paid places, no entry fee
- Entries close: 7 Dec 2026 15:05 WIB (08:05 UTC)
