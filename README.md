# Phone Dies at 1%: One-Line Joke Contest

[![make.fun](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun/c/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/cassim1030/phone-dies-at-1-joke/rank.svg)](https://make.fun/c/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/cassim1030/phone-dies-at-1-joke/reward.svg)](https://make.fun/c/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

make.fun entry for **Phone Dies at 1%: One-Line Joke Contest**
(`u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29`).
Bounty page: [u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

One funny line about the moment a phone hits 1% and dies: it survives the
panic and the charger hunt, then goes black at the worst possible second.

> My phone at 1% can survive anything — except the exact second I finally find the charger.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22.18+
```

Writes `entry.txt` (89 characters, inside the sealed gate of 1–140).
Re-running produces byte-identical output. The program checks the character
count itself and refuses to write anything outside the gate, then reads the
file back and verifies it byte-for-byte.

## Files

- `main.ts` — the entrypoint; writes the joke to `$MAKEFUN_OUTPUT_DIR/entry.txt`
- `.makefun/owner.json` — wallet claim file
- `LICENSE` — MIT
