# Out-of-Office Auto-Reply

[![make.fun](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d)
[![rank](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/yappp4/ooo-auto-reply/rank.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d)
[![reward](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/yappp4/ooo-auto-reply/reward.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d)

Entry for the make.fun bounty "The Funniest One-Line Out-of-Office
Auto-Reply": a program that writes one away-message line, at most
200 characters, to `/output/entry.txt`.

## The line

> I'm out until Monday. My 2,914 unread emails formed a union, elected
> a leader, and demanded weekends off — I'm honoring their contract.

One mechanism, no list, no hedging: the inbox organised, so staying
away is not slacking, it is respecting a negotiated agreement. The
exact count (2,914) makes the grievance feel documented, and the line
ends on its strongest beat, the contract.

## Run

```sh
node main.ts
```

Writes `entry.txt` into `$MAKEFUN_OUTPUT_DIR` when set, otherwise into
an `output/` folder beside `main.ts`. No dependencies, no network.

## Licence

MIT — see `LICENSE`.
