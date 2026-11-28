#!/usr/bin/env node
/**
 * Creates Ironsight Care Stripe Products, monthly Prices, and Payment Links.
 * Requires STRIPE_SECRET_KEY in env (or Cursor secret once bound to a runtime that injects it).
 * Usage: STRIPE_SECRET_KEY=sk_... node create-stripe-care-prices.mjs
 */
const key = process.env.STRIPE_SECRET_KEY;
if (!key) {
  console.error('Missing STRIPE_SECRET_KEY — bind via Cursor Secrets or export, then re-run.');
  process.exit(1);
}

const plans = [
  { name: 'Ironsight Host & Edit', amount: 4900, lookup: 'ironsight_host_edit' },
  { name: 'Ironsight Care + Posts', amount: 7900, lookup: 'ironsight_care_posts' },
  { name: 'Ironsight Growth Care', amount: 9900, lookup: 'ironsight_growth_care' },
];

async function stripe(path, body) {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(body),
  });
  const json = await res.json();
  if (json.error) throw new Error(`${path}: ${json.error.message}`);
  return json;
}

const out = [];
for (const p of plans) {
  const product = await stripe('products', {
    name: p.name,
    'metadata[lookup]': p.lookup,
  });
  const price = await stripe('prices', {
    product: product.id,
    unit_amount: String(p.amount),
    currency: 'gbp',
    'recurring[interval]': 'month',
  });
  const link = await stripe('payment_links', {
    'line_items[0][price]': price.id,
    'line_items[0][quantity]': '1',
  });
  out.push({ name: p.name, product: product.id, price: price.id, url: link.url });
  console.log(`${p.name}: ${link.url}`);
}
console.log(JSON.stringify(out, null, 2));
