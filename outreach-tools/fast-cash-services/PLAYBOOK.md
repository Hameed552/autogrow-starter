# Fast-cash playbook (14 days)

**Goal:** paid closes this week — not demos, not free websites.  
**Window:** start 28 Nov 2026 → ~12 Dec 2026.

## Offers (locked)

### A) Salon Booking + Reminders — £99

**Promise:** Online booking page + automatic appointment reminders. Live in 3–5 days.  
**Stack (default):** Fresha / Booksy / Calendly (free tier) + Google Calendar + SMS/WhatsApp reminder templates + 15-min handover call.  
**Upsell:** Custom SMS (Twilio) or Notion client ops → £149 total (£49 more).

### B) UK CV Rewrite — £49 Express / £99 Full

**Express (£49):** 1× UK CV (Word + PDF), ATS-friendly, 24–48h.  
**Full (£99):** CV + LinkedIn headline + About + Featured bullets + 1 revision.

## 24/7 cadence (Hameed: zero idle)

Timers must always be armed. Every agent wake **ends** by verifying/recreating:

| Timer | Schedule |
| --- | --- |
| `fast-cash-cooldown-send` / send follow-ups | once / 240s batches while drafts remain |
| `fast-cash-daily` | `0 8 * * *` UTC |
| `fast-cash-afternoon` | `0 14 * * *` UTC |
| `fast-cash-watch` | every 10800s |

If `expiresAt` < 48h → unsubscribe + recreate. Never Sunnyside.

## Daily motion

| Slot | Action |
| --- | --- |
| ~08:00 UTC | Inbox → fulfill PAID → morning cold (≤10) |
| Watch every ~3h | Inbox chase + ≤2 cold if under daily 20 |
| ~14:00 UTC | Afternoon cold to fill daily cap |
| Any wake | Rearm timers; log; push |

## Cool-down & Ironsight isolation

- **Until 29 Nov UK morning:** no new cold from this Gmail for Ironsight *or* fast-cash (same reputation). **Drafts OK.**
- Never send website £199 cold as part of this experiment.
- Never touch Sunnyside.
- When sending resumes: max **20**/day total across all lanes on this Gmail, ≥4 min gap, ≤2 per 30 min, rotate copy.

## Close path

1. Interest → send offer one-pager from `emails/` reply scripts.
2. Yes → `PAYMENT.md` link for £49 / £99.
3. Paid → intake form (`fulfillment/`) → deliver → ask for review + referral.

## Channels

| Channel | Use |
| --- | --- |
| Gmail | Primary salon + CV cold (after cool-down) |
| LinkedIn | CV DMs + posts (`scripts/linkedin-*.md`) — manual if no LinkedIn MCP |
| Facebook | Local salon owner groups + Edinburgh jobs groups (`scripts/fb-*.md`) |
| Walk / call | Leith beauty/barber — pitch booking £99 (faster than website) |
| Buffer | Not usable (only Grinch IG connected) |

## Success metrics (14 days)

| Metric | Target |
| --- | --- |
| Touches logged | ≥120 |
| Conversations | ≥15 |
| Paid closes | ≥3 (£49–£99) |
| Cash collected | ≥£200 |
