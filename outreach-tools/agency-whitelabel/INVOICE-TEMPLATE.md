# Partner wholesale invoice template (Ironsight)

Use when a partner agrees or briefs a job. Agent emails this as plain text — no Hameed action required once payment rail exists.

## Status of payment rails

| Rail | Status |
| --- | --- |
| Stripe via Zapier (`create_invoice` / `create_payment_link`) | **Enabled on Zapier MCP but needs Hameed one-time OAuth:** https://mcp.zapier.com/api/v1/connect-auth/StripeCLIAPI?accountId=28862078 |
| PayPal / Monzo payment link | Not configured (also blocked on fast-cash lane) |
| Fallback | Email invoice + “reply PAID with transfer ref” until Stripe connected |

After Stripe auth: create Product “Ironsight white-label standard build”, Price £299 or £349, Payment Link or Invoice for 50% deposit.

---

## Email subject

`Invoice INV-WL-{YYYYMMDD}-{NN} — Ironsight white-label deposit ({Partner})`

## Body

```
Invoice INV-WL-{YYYYMMDD}-{NN}
From: Hameed · Ironsight
To: {Partner company} ({Partner email})
Date: {UK date}

Description: White-label website build (standard package) — 50% start deposit
Wholesale agreed: £{wholesale}
Deposit due now (50%): £{deposit}
Balance on staging approval: £{balance}
Turnaround: 5–7 working days after brief + this deposit
Brand: under your name only (no Ironsight on client site)

Pay: {payment_link_or_instructions}

Or reply to this email confirming bank/PayPal preference and we will send details.

Terms: ONE-PAGER partner terms already agreed / attached summary.
Thank you —
Hameed · Ironsight
07915 783093
hameedabdulhameed42@gmail.com
```

## Numbering

Log every invoice in `INVOICES.csv`. Next number = max NN + 1 for that day.
