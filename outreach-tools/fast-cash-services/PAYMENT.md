# Payment (Gmail-only close)

**Stripe / PayPal / Airwallex:** not connected in this environment (Zapier Stripe = 0 connections; Airwallex declined). Do **not** stall on MCP auth. Stay on Gmail.

## Live links

| Product | Amount | Link / method |
| --- | --- | --- |
| CV Express | £49 | Email invoice → bank/Monzo via phone `07915 783093` |
| CV + LinkedIn Full | £99 | same |
| Salon booking + reminders | £99 | same |
| Salon reminders-only | £49 | same |
| Salon + custom SMS | £149 | same |

When Stripe later connects via Zapier, replace rows with `buy.stripe.com/…` links and prefer those.

## Close script (yes reply — agent sends)

```
Great — you're in.

Invoice: £[49/99] for [CV Express / CV+LinkedIn / booking+reminders].
Pay by bank transfer or Monzo. Call/WhatsApp 07915 783093 and I'll give account details in under a minute (keeps details off email).

Or reply PAID with the reference once sent and I'll start the same day.
Hameed · Ironsight
```

## Paid detection (agent)

Mark **PAID** only when:
- Client emails `PAID` / transfer confirmation, **or**
- Bank/Monzo/Stripe receipt appears in Gmail for that amount + matching thread.

Then send intake from `fulfillment/` and deliver.
