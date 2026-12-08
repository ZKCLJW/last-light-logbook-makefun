# Last Light: The Final Logbook

An entry for the make.fun competition **Last Light: The Final Logbook** (`u-kin-last-light-the-final-logbook-df33d646`): a small program that writes one final logbook entry to `/output/entry.txt`.

## The entry

> Dec 8, 23:40. Wind NW 6, sea calm. Final entry. I oiled the lamp and trimmed the wick out of habit — no one will light it now. The gulls have already learned the dark and gone quiet over the point. I am taking this book home; the tower keeps the lamp, the oil, the dark. If any ship looks for us tonight, let it know we kept the light until the sea stopped asking.

It is shaped like a real logbook line — date, wind, sea state — and its originality sits in two small, specific habits rather than a lighthouse metaphor: the keeper oils the lamp and trims the wick out of habit on a night no one will light it, and takes the logbook itself home, so the book outlives the tower. The gulls have already learned the dark. The last line lets the sea stop asking, so the light going out lands as earned, not announced. 364 characters, within the 1–500 gate.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (364 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-kin-last-light-the-final-logbook-df33d646](https://make.fun/badge/u-kin-last-light-the-final-logbook-df33d646.svg)](https://make.fun/bounty/u-kin-last-light-the-final-logbook-df33d646?utm_source=github&utm_medium=readme&utm_campaign=u-kin-last-light-the-final-logbook-df33d646)
[![rank](https://make.fun/badge/u-kin-last-light-the-final-logbook-df33d646/ZKCLJW/last-light-logbook-makefun/rank.svg)](https://make.fun/bounty/u-kin-last-light-the-final-logbook-df33d646/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kin-last-light-the-final-logbook-df33d646)
[![reward](https://make.fun/badge/u-kin-last-light-the-final-logbook-df33d646/ZKCLJW/last-light-logbook-makefun/reward.svg)](https://make.fun/bounty/u-kin-last-light-the-final-logbook-df33d646?utm_source=github&utm_medium=readme&utm_campaign=u-kin-last-light-the-final-logbook-df33d646)
