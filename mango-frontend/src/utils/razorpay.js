// Razorpay script loader - loads checkout.js dynamically on demand
let razorpayPromise = null

export function loadRazorpay() {
  if (razorpayPromise) return razorpayPromise

  razorpayPromise = new Promise((resolve, reject) => {
    if (window.Razorpay) {
      resolve(window.Razorpay)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => {
      if (window.Razorpay) resolve(window.Razorpay)
      else reject(new Error('Razorpay loaded but window.Razorpay is undefined'))
    }
    script.onerror = () => {
      razorpayPromise = null
      reject(new Error('Failed to load Razorpay checkout script'))
    }
    document.body.appendChild(script)
  })

  return razorpayPromise
}
