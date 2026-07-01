import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowRight, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import AuthLayout from '../../components/layout/AuthLayout'
import AuthInput from '../../components/ui/AuthInput'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) { setError('Email is required'); return }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Enter a valid email'); return }
    setError('')
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSent(true)
    }, 900)
  }

  return (
    <AuthLayout
      side="buyer"
      title={sent ? 'Check your email' : 'Forgot password?'}
      subtitle={
        sent
          ? `If an account exists for ${email}, we've sent a reset link.`
          : 'No worries machi. Enter your email and we\'ll send a reset link.'
      }
    >
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div
              className="relative rounded-2xl p-6 flex items-start gap-4"
              style={{
                background: 'rgba(0, 230, 118, 0.08)',
                border: '1px solid rgba(0, 230, 118, 0.4)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #00E676, #00C853)',
                  boxShadow: '0 0 20px rgba(0, 230, 118, 0.4)',
                }}
              >
                <Check size={18} className="text-white" strokeWidth={3} />
              </div>
              <div>
                <div className="font-display font-bold text-ink">Reset link sent</div>
                <p className="text-sm text-ink-muted mt-1">
                  Check your inbox (and spam folder) for an email from MangoBite. The link expires in 30 minutes.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => { setSent(false); setEmail('') }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-display font-semibold text-sm border border-bg-border text-ink-muted hover:text-ink hover:border-ink-dim transition-all duration-200"
            >
              Try another email
            </button>

            <div className="text-center text-sm text-ink-muted pt-2">
              Remembered it?{' '}
              <Link to="/login" className="text-mango font-semibold hover:underline">
                Back to login
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <AuthInput
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError('') }}
              placeholder="you@example.com"
              icon={Mail}
              autoComplete="email"
              required
              error={error}
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold transition-all duration-300 disabled:opacity-70"
              style={{
                background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
                color: '#07070C',
              }}
              onMouseEnter={(e) => {
                if (!submitting) e.currentTarget.style.boxShadow = '0 0 24px rgba(255, 214, 10, 0.5)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {submitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-bg-base/30 border-t-bg-base rounded-full"
                  />
                  Sending...
                </>
              ) : (
                <>
                  Send Reset Link
                  <ArrowRight size={16} strokeWidth={2.5} />
                </>
              )}
            </button>

            <div className="text-center text-sm text-ink-muted pt-2">
              Remember your password?{' '}
              <Link to="/login" className="text-mango font-semibold hover:underline">
                Back to login
              </Link>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  )
}
