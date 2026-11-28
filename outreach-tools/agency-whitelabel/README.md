# Agency white-label partner pipeline (Ironsight)

**Owner:** Hameed · Ironsight  
**Offer:** White-label website builds for UK/Scotland web agencies & freelancers who sell sites but are backlog-heavy.  
**Client list price anchor:** £499 (agency may charge more; we wholesale).  
**Experiment window:** ~14 days from 28 Nov 2026 (America/Toronto).  
**Repo lane:** `outreach-tools/agency-whitelabel/` only.

## Hard rules

- **Zero manual for Hameed:** agent sends email outreach, follow-ups, terms, and invoices. Do not wait for Send-as rename, PR merge, or LinkedIn. Skip LinkedIn if no API — expand email-only prospects instead.
- **Never Sunnyside Garage** (or any name in sibling `same-day-cash/DO-NOT-CONTACT.md`).
- **Do not edit** `outreach-tools/same-day-cash/EMAIL-SAFE-SENDING.md` or that worker’s cool-down / NEW-client send caps. Coordinate only via *this* folder.
- Shared Gmail (`hameedabdulhameed42@gmail.com`) still needs care: personalize, plain text, rotate copy, ≥4 min between sends, no bursts. Prefer partner drafts during NEW-client cool-downs; **agent sends** when cool-down lifts (do not wait for display-name fix).
- Preferred display name: **Hameed · Ironsight** (nice-to-have, not a send blocker).

## Ideal partner

- UK/Scotland (Edinburgh, Glasgow, Aberdeen, Dundee, central belt) agency or freelancer who **sells** brochure/small-business sites.
- Backlog, overflow, design-only shops that need build capacity, or marketing agencies without in-house builders.
- **Deprioritize** shops that already market *their own* white-label overflow to agencies (direct competitors for this lane) unless pitching peer overflow only.

## Pricing split (negotiate)

| Piece | Suggested start |
| --- | --- |
| End-client price | £499 (or partner’s higher list) |
| Ironsight wholesale (standard 5-page) | **£299–£349** |
| Partner margin | **£150–£200+** on £499 |
| Deposit | 50% to start; 50% on partner approval |
| Turnaround | **5–7 working days** after brief + assets |
| Rush | Quote separately |

Full commercial terms: `ONE-PAGER-TERMS.md`.

## Files

| File | Purpose |
| --- | --- |
| `ONE-PAGER-TERMS.md` | Partner terms sheet |
| `emails/partner-pitch-variants.md` | Email + LinkedIn scripts |
| `LEADS.csv` | Prospect queue |
| `OUTREACH-LOG.csv` | Every touch logged |
| `SENT-LOG.md` | Narrative send/reply log |
| `PARTNER-AGREEMENTS.md` | Signed / verbal / paid jobs |

## Daily loop (maximize paid work)

1. Inbox: partner replies only (search `subject:(white-label OR overflow OR partner) OR from:(agency domains)`).
2. Close: book 15-min call → send terms → deposit invoice / Stripe.
3. Hunt: add 5–10 Scotland/UK leads to `LEADS.csv` with verified email.
4. Send: personalized variant, log row in `OUTREACH-LOG.csv`, commit.
5. Follow up day 3–4 if no reply (variant B).
6. Status mirror: `/cursor/stores/self/internal/agency-whitelabel-status.md`

## Success metrics (14 days)

- Partner agreements signed or clear verbal + paid overflow job.
- Logged outreach for every contact.
- CSV + playbook committed/pushed on branch `cursor/agency-whitelabel-partners-8fbc`.
