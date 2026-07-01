# 🔑 Razorpay Setup Guide

## ⚡ Quick Start (3 steps)

### 1. Copy the env template

```bash
cp .env.example .env.local
```

### 2. Get your Razorpay keys

Visit https://dashboard.razorpay.com/app/keys and grab your **Key ID**:
- `rzp_test_xxx` for sandbox/development
- `rzp_live_xxx` for production

### 3. Paste it into `.env.local`

```bash
VITE_RAZORPAY_KEY_ID=rzp_test_abc123xyz789
```

### 4. Restart dev server

```bash
npm run dev
```

That's it! ✅ The checkout will automatically detect the real key and switch from demo mode to live Razorpay.

---

## 🔒 Security & Why env files matter

**Without env files (the old way):**
- ❌ Keys hardcoded in source code
- ❌ Committed to git → exposed forever in history
- ❌ Same key in dev AND production
- ❌ Can't have different teammates use different test keys

**With env files (now):**
- ✅ Keys in `.env.local` which is gitignored
- ✅ Each developer has their own local key
- ✅ Production uses different keys from dev
- ✅ Deploy with platform-specific env vars (Netlify, Vercel, Hostinger, etc.)

---

## 📋 Environment variables

| Variable | Required | Description |
|---|---|---|
| `VITE_RAZORPAY_KEY_ID` | ✅ Yes | Your Razorpay Key ID (public, safe in frontend) |
| `VITE_BRAND_NAME` | No | Override the brand name shown in Razorpay modal (defaults to "MangoBite") |
| `VITE_API_BASE_URL` | No | Your backend URL for order creation & signature verification |

### Why the `VITE_` prefix?

Vite only exposes env vars starting with `VITE_` to the frontend. This is a safety feature — secrets like database passwords without that prefix stay server-side only.

---

## 🧪 Test mode

When your `.env.local` has a `rzp_test_xxx` key, you'll see a yellow **"Test Mode"** badge next to "Powered by Razorpay" on the checkout page. That's your reminder no real money is moving.

### Test cards:
- ✅ **Success:** `4111 1111 1111 1111` (any future expiry, any CVV)
- ❌ **Failure:** `5104 0600 0000 0008`
- 💸 **UPI test:** `success@razorpay`

---

## 🚀 Production deployment

When you're ready to go live:

### 1. Get your live Razorpay key
- Complete KYC on Razorpay dashboard
- Switch to live mode and grab the `rzp_live_xxx` key

### 2. Set env vars on your hosting platform

**Netlify:**
- Site settings → Environment variables → Add variable
- `VITE_RAZORPAY_KEY_ID = rzp_live_xxx`

**Vercel:**
- Project settings → Environment Variables
- Add `VITE_RAZORPAY_KEY_ID` for production scope

**Hostinger (or other VPS):**
- Create `.env.production` on the server with the live key
- OR set env vars via your build pipeline

### 3. Build with the right env

```bash
npm run build
```

Vite picks up the env vars at build time and bakes them into the bundle. The "Test Mode" badge will disappear automatically when a `rzp_live_*` key is detected.

---

## 🛡️ Backend integration (for production)

Frontend-only Razorpay works, but **for real money flows you need a backend** to:

### A. Create orders securely

Without backend orders, users could tamper with the amount in browser dev tools. Set up an endpoint that:

```js
// POST /api/razorpay/create-order
{
  amount: 11600,      // paise
  currency: "INR",
  receipt: "mb_xxx"
}

// Response:
{
  orderId: "order_abc123"
}
```

Use Razorpay's [Orders API](https://razorpay.com/docs/api/orders/) on your server with the **Key Secret** (which stays server-side ONLY).

### B. Verify payment signatures

When payment succeeds, Razorpay sends 3 IDs back. Your backend must verify the HMAC signature:

```js
// POST /api/razorpay/verify
{
  razorpay_payment_id: "pay_xxx",
  razorpay_order_id: "order_xxx",
  razorpay_signature: "abc123..."
}
```

If you skip this, attackers can fake successful payments. See [Razorpay's verification docs](https://razorpay.com/docs/payments/server-integration/nodejs/install/).

### C. Wire it up

Set `VITE_API_BASE_URL=https://your-backend.com` in `.env.local`.

The checkout code in `Checkout.jsx` will **automatically** start calling:
- `${VITE_API_BASE_URL}/api/razorpay/create-order`
- `${VITE_API_BASE_URL}/api/razorpay/verify`

Both endpoints just need to exist on your backend — no frontend changes needed.

### D. Set up webhooks

In Razorpay dashboard, set webhook URL to `${VITE_API_BASE_URL}/api/razorpay/webhook` for events:
- `payment.captured` — payment successful
- `payment.failed` — payment failed
- `refund.created` — refund initiated

---

## 📁 File locations

```
.env.example                      ← Template (committed)
.env.local                        ← Your real keys (NEVER commit)
.gitignore                        ← Already excludes env files
src/config/razorpay.js            ← Reads from import.meta.env
src/utils/razorpay.js             ← Script loader
src/pages/Checkout.jsx            ← Uses everything above
```

---

## ⚠️ NEVER add to frontend env

These belong on the **backend only**:

- ❌ Razorpay **Key Secret** (`xxx_secret_xxx`)
- ❌ Database connection strings
- ❌ JWT signing secrets
- ❌ Admin API keys
- ❌ Any private credentials

Frontend env vars are bundled into the build and visible to anyone who inspects your site. Only `VITE_RAZORPAY_KEY_ID` is safe — Razorpay designed it to be public.

---

## 🆘 Troubleshooting

**"Demo mode" toast keeps showing**
- Check `.env.local` exists in the project root (not in `src/`)
- Make sure the variable starts with `VITE_`
- Restart `npm run dev` — env changes need a server restart

**Razorpay modal doesn't open**
- Check browser console for errors
- Make sure your Razorpay account is active
- Test in incognito to rule out browser extension issues

**Payment fails in test mode**
- Use the official test cards (above)
- Don't use real card numbers in test mode

---

## 🔗 Resources

- Razorpay Docs: https://razorpay.com/docs/
- Vite Env Vars: https://vitejs.dev/guide/env-and-mode.html
- Support: https://razorpay.com/support/

---

Built by Sunbae for MangoBite 🥭
