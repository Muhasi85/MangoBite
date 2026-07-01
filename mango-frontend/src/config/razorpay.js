// ═══════════════════════════════════════════════════════════════════════
// RAZORPAY CONFIGURATION
// ═══════════════════════════════════════════════════════════════════════
//
// 🔑 KEYS ARE READ FROM .env.local — NEVER hardcode them here.
//
// Quick setup:
//   1. Copy .env.example to .env.local
//   2. Paste your real key from https://dashboard.razorpay.com/app/keys
//   3. Restart `npm run dev`
//
// IMPORTANT:
//   - .env.local is in .gitignore — your real key never gets committed
//   - Only variables prefixed with VITE_ are exposed to the frontend
//   - The Key Secret stays on your BACKEND only, never in frontend code
// ═══════════════════════════════════════════════════════════════════════

export const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || ''

// Helper to check if real key is configured
export const isRazorpayConfigured = () =>
  RAZORPAY_KEY_ID &&
  !RAZORPAY_KEY_ID.includes('YOUR_KEY_HERE') &&
  RAZORPAY_KEY_ID.length > 10

// Detect mode for UI badges
export const isTestMode = () => RAZORPAY_KEY_ID.startsWith('rzp_test_')
export const isLiveMode = () => RAZORPAY_KEY_ID.startsWith('rzp_live_')

// Razorpay checkout theme — stays consistent across the app
export const RAZORPAY_THEME = {
  color: '#FFD60A', // MangoBite brand mango
  backdrop_color: 'rgba(7, 7, 12, 0.9)',
}

export const RAZORPAY_BRAND = {
  name: import.meta.env.VITE_BRAND_NAME || 'MangoBite',
  description: 'Premium Digital Assets Marketplace',
  image: '/favicon.svg',
}

// Backend API base — for order creation & signature verification (production)
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
