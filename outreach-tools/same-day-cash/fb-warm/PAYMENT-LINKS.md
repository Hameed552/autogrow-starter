# Care plan payment links (auto-close)

**Primary close path (live now — no Stripe OAuth required):** PayPal checkout URLs using `hameedabdulhameed42@gmail.com`.

| Plan | £/mo | One-click PayPal (GBP) |
| --- | --- | --- |
| Host & Edit | 49 | https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=hameedabdulhameed42%40gmail.com&item_name=Ironsight+Host+%26+Edit+%28month+1%29&amount=49.00&currency_code=GBP&no_shipping=1&no_note=0 |
| Care + Posts | 79 | https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=hameedabdulhameed42%40gmail.com&item_name=Ironsight+Care+%2B+Posts+%28month+1%29&amount=79.00&currency_code=GBP&no_shipping=1&no_note=0 |
| Growth Care | 99 | https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=hameedabdulhameed42%40gmail.com&item_name=Ironsight+Growth+Care+%28month+1%29&amount=99.00&currency_code=GBP&no_shipping=1&no_note=0 |
| Website deposit (bundle) | 199 | https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=hameedabdulhameed42%40gmail.com&item_name=Ironsight+Website+deposit&amount=199.00&currency_code=GBP&no_shipping=1&no_note=0 |

Buyer note: ask them to put **business name** in PayPal note. Agent marks `COMMITTED` in `MRR-PIPELINE.csv` when PayPal receipt hits inbox (`from:paypal.com` / `from:service@paypal`).

## Stripe subscriptions (preferred recurring)

Zapier Stripe is **enabled but needs auth** once:  
https://mcp.zapier.com/api/v1/connect-auth/StripeCLIAPI?accountId=28862078  

Also bound for published app: `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY` (Cursor Secrets UI).

When either is available, run `scripts/create-stripe-care-prices.mjs` (creates Products + Prices + Payment Links for £49/£79/£99 monthly) and paste URLs into the table below.

| Plan | Stripe Payment Link |
| --- | --- |
| Host & Edit £49/mo | _pending Stripe auth/secret_ |
| Care + Posts £79/mo | _pending Stripe auth/secret_ |
| Growth Care £99/mo | _pending Stripe auth/secret_ |

## Close email snippet

```
Awesome — {Plan} at £{price}/mo.

Pay month 1 here: {PAYPAL_OR_STRIPE_LINK}

Reply with (1) site URL (2) FB/IG to post on (3) anything that must not change.
```
