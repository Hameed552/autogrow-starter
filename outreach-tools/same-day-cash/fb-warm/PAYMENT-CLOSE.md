# Payment close (no link yet)

Stripe Zapier actions are enabled on this MCP server but **Stripe account is not connected** (`needs_auth`). Until a Stripe/PayPal/Monzo link exists, use this close:

## Soft close (outbound)

```
£199 deposit to start · £499 total · live this week.

Reply YES and I’ll send the payment link straight away and start.
If not, reply no and I won’t chase.
```

## On YES (log immediately)

1. Log `outcome=yes_awaiting_payment` + timestamp in `FB-TRACKING.csv` / email log.
2. Reply:

```
Brilliant — thanks. I’ll send the £199 payment link as soon as it’s ready (same day).
Meanwhile reply with:
• logo (or say none)
• brand colours
• phone / WhatsApp
• opening hours
• 3 main services

Hameed · Ironsight · 07915 783093
```

3. Status report: increment pipeline yes; deposit £ still 0 until paid.

## Creating the £199 link (when Stripe auth exists)

Zapier action: `create_payment_link` (or product+price+payment link).
- Amount: **19900** minor units GBP
- Product name: Ironsight website deposit
- Save URL to `payment-links.md` and status file
- Then send link to every `yes_awaiting_payment` lead within minutes

Auth URL (Hameed only — cannot complete without his Stripe login):  
https://mcp.zapier.com/api/v1/connect-auth/StripeCLIAPI?accountId=28862078
