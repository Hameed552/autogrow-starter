# Playbook — Facebook / Marketplace / local groups

## Offer (lock this)

- **Product:** Simple mobile-friendly business website (salon, barber, café, bakery, nails, trades)
- **Deposit:** £199 today (card / bank / PayPal / SumUp / Monzo)
- **Total:** £499
- **Promise:** Live this week · booking / WhatsApp button · Google-friendly
- **Upsells (only after website interest):** QuoteGenie / ReviewBoost — do not lead with these on FB
- **Contact:** Message on platform first; phone **07915 783093**; sign as **Hameed · Ironsight**
- **Demo:** https://quotegeni.netlify.app (supporting proof; website is the primary pitch)

## Hard rules

1. **Never contact Sunnyside Garage** (see `../DO-NOT-CONTACT.md`).
2. Prefer towns already in `../LEADS-QUEUE.csv` — drain those before new geography.
3. No spam blasts. One thoughtful post or DM at a time. Respect group rules.
4. Never invent payment links. If Stripe/PayPal link missing, take bank details / ask Hameed for link and still book the yes.
5. Stay off the cold-email worker's send logs and Gmail cadence.

## Targeting order (drain existing towns)

Priority clusters (from lead queue density):

1. **Edinburgh fringe / Midlothian:** Bonnyrigg, Dalkeith, Broxburn, Livingston
2. **Lanarkshire / Glasgow belt:** Coatbridge, Cambuslang, Hamilton, Uddingston, Paisley, Johnstone, Barrhead, Renfrew, Port Glasgow, Clydebank, Bishopbriggs, Kirkintilloch, Cumbernauld, Newton Mearns
3. **Angus / NE coast:** Arbroath, Carnoustie, Montrose, Dundee, St Andrews
4. **Ayrshire:** Ayr, Maybole, Girvan, Irvine, North Ayrshire
5. **Falkirk / Stirling belt:** Falkirk, Stirling, Denny, Bathgate
6. **Highlands / NE:** Inverness, Inverurie, Banchory, Banff, Elgin, Nairn, Dingwall, Fort William, Peterhead, Aberdeenshire
7. **Borders / others:** Kelso, Peebles, Melrose, Helensburgh, Dumfries, Lerwick, Thurso, Wick, etc.

**Business types that convert on FB:** nails/beauty, barbers, bakeries, cafés, mobile beauty — already over-indexed in the queue.

## Surfaces

### A. Marketplace listing (seller)

Post once (refresh weekly if needed):

**Title:** Website for your business — live this week (£199 to start)

**Body:** see Marketplace listing copy below.

**Category:** Services / Other services · Location: Edinburgh (or town of the day) · Price: £499 (note deposit in description)

### B. Marketplace buyer DMs

Search Marketplace in target towns for: nails, barber, bakery, café, beauty, salon (businesses advertising services). Soft DM — never paste the full pitch first.

### C. Local Facebook groups

Search: `[Town] buy and sell`, `[Town] community`, `[Town] businesses`, `[Town] noticeboard`.  
Read rules. Prefer “services allowed” groups. One post per group per week max.

### D. Nextdoor / local apps

Same copy as local group post if account available. Otherwise skip and note blocker.

## Rate limits (stay alive)

| Action | Cap | Spacing |
| --- | --- | --- |
| New Marketplace DMs | **15 / day** | ≥3 min apart |
| New group posts | **4 / day** | different towns; ≥20 min apart |
| Replies to inbound | **unlimited** (priority) | reply within 1 hour when online |
| Same group re-post | **1 / 7 days** | refresh with slight copy change |
| Friend requests | **0** (do not) | — |
| Comments under others' posts | **8 / day** | helpful, not pitchy; soft CTA |

If FB warns / checkpoints / blocks: **stop sending for 24h**, document in status, keep drafting queue.

## Scripts

### Marketplace listing

```
Website for your local business — live this week

Salons, barbers, cafés, bakeries, nails & trades:

• Simple mobile site
• WhatsApp / booking button
• Live this week
• £499 total · £199 deposit to start today

I'm Hameed from Ironsight (Scotland). Message me here with your business name and town — I'll show you what it could look like.

07915 783093
```

### Local group post

```
Hi all — quick one for local businesses.

If you've got Google reviews / a Facebook page but no proper website, I can get a simple mobile site live this week (booking / WhatsApp button included).

£199 to start today · £499 total.

Message me with your business name — happy to show a quick example first.
Hameed · Ironsight
```

### Soft Marketplace / page DM (opener)

```
Hi — saw your [nails/barber/bakery] listing in [town]. Looks busy. Do you already have a website, or is Facebook your main shop window?
```

### After they engage

```
Makes sense. I build simple sites for local businesses like yours — live this week, WhatsApp button, mobile-friendly. £199 deposit today, £499 total. Want me to sketch what yours could look like, or easier to jump on a 5-min call (07915 783093)?
```

### Close for deposit

```
Christmas bookings pick up fast. £199 deposit to start · £499 total · live this week.
Reply YES and I’ll send the payment link as soon as you’re ready.
```

(If a Stripe/PayPal link already exists, paste it immediately instead.)

### Objection handles

| They say | You say |
| --- | --- |
| Too expensive | One-off, not a monthly retainer. Deposit just starts this week — full £499. |
| Think about it | Fair — I only take a couple of new builds a week. Want me to hold a slot until tonight with the £199? |
| Just Facebook is fine | FB is great for regulars. A site catches Google searches + lets strangers book without messaging you 20 times. |
| Send info | Happy to — easiest is your business name + a photo of the shopfront / logo and I'll mock a quick layout today. |
| Already have a site | Nice — if it's not getting enquiries I can rebuild clean for the same £499. Otherwise I'll leave you be. |

### After yes

1. Send payment method immediately (link or bank details from Hameed).
2. Confirm: £199 deposit · £499 total · go-live this week.
3. Ask: logo, colours, phone, WhatsApp number, opening hours, 3 services.
4. Log deposit in `FB-TRACKING.csv` + status report.

## Daily loop (while experiment runs)

1. Check Messenger / Marketplace inbox — reply first.
2. Push next 5 walk-sheet targets (DMs or 1–2 group posts).
3. Log every touch in `FB-TRACKING.csv`.
4. Update status file with counts + blockers.
5. Queue drafts for next session if auth-blocked.

## Auth / login blockers

If browser cannot log into Facebook:

1. Document exact blocker (login wall, 2FA, checkpoint, captcha).
2. Keep filling `FB-QUEUE.md` and walk sheet with ready-to-paste copy.
3. Ask coordinator / Hameed for a logged-in session or paste-ready posts.
4. Do not create fake accounts.
