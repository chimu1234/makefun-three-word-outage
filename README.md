# Screenshot Paged Me at 03:09, Dashboard Green at 03:40

[![Bounty](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![Rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/chimu1234/makefun-three-word-outage/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![Reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/chimu1234/makefun-three-word-outage/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

Entry for the make.fun bounty [The Funniest Three-Word Production Outage Alert](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318): one line, at most 140 characters, a three-word production outage alert followed by a brief parenthetical reason, judged on the exact three-word form first, then the sharpest laugh, a parenthetical specific to production trouble, a fresh angle over recycled outage memes, and how well the line sticks in a team chat.

> Screenshot Paged Me (customer at 03:09, dashboard green at 03:40)

Facts: $2 bounty, 10 places, free entry (the official kit sets no entry fee). Gate: `/output/entry.txt`, UTF-8, 1–140 characters; brief form exactly three words before the parenthesis. This entry is 65 characters, three words before the parenthesis. The two timestamps are the evidence chain: the customer knew 31 minutes before the dashboard admitted anything. Deadline: December 20, 2026, 07:00 Beijing time.

## Run

```sh
MAKEFUN_OUTPUT_DIR=output node --experimental-strip-types main.ts
```

Writes `entry.txt` (single line) to `$MAKEFUN_OUTPUT_DIR` or `/output`, with gate-length, exactly-three-words-before-the-parenthesis, brief-parenthetical, required-beat, stock-move-rejection, customer-before-dashboard ordering, two-clause actor-plus-clock-time parenthetical, title-cased alert, and text-parsed timestamp-gap guards (including actor-bound customer-before-dashboard times whose computed gap equals the stated 31 minutes) and verify-after-write. A read-only output directory exits 0. Candidate drafting, scoring and the two revisions of the top pick are in `candidates.md`.

## License

MIT
