# 14-day retainer MRR cadence

**Window:** 28 Nov 2026 → ~12 Dec 2026  
**Owner:** retainer-mrr worker · branch `cursor/retainer-mrr-4398`  
**Status file:** project store `internal/retainer-mrr-status.md`

## Daily loop (when agent wakes)

1. Inbox: human replies to Care / website / QuoteGenie threads only. Close yes → payment; no → polite end; has-site → Care pitch if not already pitched.
2. Cool-down check (`EMAIL-SAFE-SENDING.md`): if active → **no new cold**; warm replies in existing threads OK (max 2, ≥4 min).
3. When cold allowed: send up to **2** Care pitches per 30 min from `MRR-PIPELINE.csv` where status is `QUEUED-COLD` or due `QUEUED-WARM`, rotate `PITCHES.md`, log message id, update CSV.
4. Never: Sunnyside, BOUNCED, SKIP, REPLIED-NO (unless they reopen).
5. Commit + push pipeline + status every cycle with activity.
6. Prefer commitments over volume — stop a name after 2 unanswered Care touches in 14 days.

## Checkpoints

| When | Action |
| --- | --- |
| Cool-down lift (29 Nov UK morning) | First cold Care batch: Murly Tuck, Celestial, Uddingston Top Nails + any new has-site finds |
| Every ~6–8h | Inbox + 0–2 sends + status |
| Day 7 (~5 Dec) | Midpoint: committed MRR, verbal MRR, top blockers |
| Day 14 (~12 Dec) | Final rollup + pause timers |

## Metrics to maximise

- `COMMITTED` £ MRR (paid)  
- then `VERBAL` £ MRR  
- then pitched pipeline £  
