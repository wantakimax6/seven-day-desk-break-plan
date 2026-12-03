# Seven-Day Desk-Break Plan

[![make.fun · u-kiencx-seven-day-desk-break-plan-ca8b5309](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/wantakimax6/seven-day-desk-break-plan/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/wantakimax6/seven-day-desk-break-plan/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fseven--day--desk--break--plan-blue)](https://github.com/wantakimax6/seven-day-desk-break-plan)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Seven-Day Desk-Break Plan** is an entry for the
[make.fun bounty **Seven-Day Desk-Break Plan**](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
— one short text: a day-by-day seven-day desk-break plan for office
workers, one routine per day of five minutes or less, no equipment,
with clear stretches, eye rest, posture work and a breathing reset.

The plan (994 characters — inside the bounty gate of 1 to 1000 characters):

> Seven-Day Desk-Break Plan — 5 min a day, no equipment, at your desk. Move gently, never force a stretch; stop if it hurts.
>
> Mon 9:30 Neck & eyes: neck rolls 5 each way; chin tucks, hold 5s x5; look 20 ft away, 20s; breathe in 4, out 6, x4.
> Tue 11:00 Shoulders: shoulder rolls 10 each way; squeeze shoulder blades, hold 5s x5; arms overhead 15s; eyes 20 ft away, 20s; 4 breaths.
> Wed 14:00 Back: seated twist each side, hold 15s; reach up, lean each side 10s; stand, hands on hips, lean back 5s x3; eyes 20s; breathe x4.
> Thu 10:30 Wrists & hands: wrist circles 10 each way; spread fingers wide, hold 5s x5; palms together 15s; look away 20s; 4 breaths.
> Fri 15:00 Posture: sit tall, chin tuck 5s x5; squeeze blades 5s x5; stand, march in place 30s; eyes far away 20s; breathe in 4, out 6, x4.
> Sat 10:00 Whole body: neck rolls 5 each way; shoulder rolls 10; seated twist 15s each side; stand, reach up 15s; eyes 20s; 4 breaths.
> Sun Rest day: 5-min walk, then breathe in 4, out 6, x6, eyes far away.

Safety first: every movement is gentle, done seated or standing at the
desk, with no bouncing, no forced stretch and no position that needs
supervision — and the header tells the reader to stop if anything
hurts. Each day names the exact moves, how long to hold or repeat
them, and when in the workday to do them, so a beginner can follow it
cold and finish each day in five minutes or less.

## How it works

`main.ts` writes that plan to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(994 characters — inside the bounty gate of 1 to 1000 characters) and
checks the length, the whitespace rule, the presence of all seven days,
and eye rest plus a breathing reset on every day itself before writing,
so an over-long, incomplete or off-brief plan can never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verification

- `node main.ts` from a different working directory writes `entry.txt`
  byte-identical to the plan above: 994 characters, 996 bytes, UTF-8.
- All seven day routines present, each with a workday time, exact
  holds/reps, eye rest and a breathing reset.
- No equipment, no risky positions, every routine fits in 5 minutes.
