# Fulfillment checklist — Day One Package

Use this the moment a deposit clears. Target: **live within 7 days**.

## A. Money & intake (day 0)

- [ ] On YES: send invoice reply in-thread (see cold variants) — **do not wait on Hameed**
- [ ] Log `YES-INVOICED`; ask bank transfer vs PayPal
- [ ] Send intake email (copy from `templates/intake-message.md`)
- [ ] Collect: business name, phone, WhatsApp, email, address, hours, services list, logo, 3–6 photos, brand colours, existing Facebook + GBP URLs
- [ ] When funds confirmed → status `DEPOSITED` (start draft earlier if intake arrives; **do not publish** until paid)

## B. One-pager site (days 1–3)

- [ ] Create Netlify/Vercel (or client domain) one-pager from `templates/one-pager-skeleton.html`
- [ ] Sections: hero name, services, hours, map embed, call + WhatsApp buttons, footer
- [ ] Mobile check + PageSpeed sanity
- [ ] Client preview link → approve or one revision round
- [ ] Point custom domain **or** publish on free subdomain for go-live

## C. Google Business Profile (days 2–4)

- [ ] Search existing listing; claim if unclaimed (client verifies by phone/postcard)
- [ ] Primary + secondary categories
- [ ] Hours, phone, website URL, service area if mobile
- [ ] Upload photos (exterior, work, team)
- [ ] Short business description (750 chars max)
- [ ] Enable messaging if client wants it
- [ ] Confirm Maps pin is correct

## D. Review asks (day of go-live)

- [ ] Personalise `templates/review-asks.md` with business name + Google review link
- [ ] Send client the 5 scripts in one message (WhatsApp/email)
- [ ] Optional: schedule first soft ask for their next customer

## E. Close-out

- [ ] Collect remaining £150 if deposit-only
- [ ] Mark `leads.csv` → `FULFILLED` + go-live URL
- [ ] Ask for referral (friends-of-client angle) — £50 off for intro who books
- [ ] Offer Ironsight add-ons only if asked (QuoteGenie / ReviewBoost) — do not hard-sell

## Blocked?

If client ghost on assets → chase once at 48h, once at 96h, then pause build (keep deposit, note in CSV).
