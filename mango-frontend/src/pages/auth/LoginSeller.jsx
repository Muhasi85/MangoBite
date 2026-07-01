import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react'
import { motion } from 'framer-motion'
import AuthLayout from '../../components/layout/AuthLayout'
import AuthInput from '../../components/ui/AuthInput'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function LoginSeller() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Enter a valid email'
    if (!password) newErrors.password = 'Password is required'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    setTimeout(() => {
      login('seller', {
        name: email.split('@')[0].replace(/[.\-_]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
        email,
        avatar: email[0]?.toUpperCase() || 'S',
        company: 'My Studio',
      })
      toast.success('Welcome back!', 'Logged in as seller', { duration: 2000 })
      navigate('/seller/dashboard')
    }, 900)
  }

  return (
    <AuthLayout
      side="seller"
      title="Seller Portal"
      subtitle="Log in to manage your store, products, and earnings"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthInput
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setErrors({ ...errors, email: '' }) }}
          placeholder="seller@example.com"
          icon={Mail}
          autoComplete="email"
          required
          error={errors.email}
        />
        <AuthInput
          label="Password"
          type="password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setErrors({ ...errors, password: '' }) }}
          placeholder="Enter your password"
          icon={Lock}
          autoComplete="current-password"
          required
          error={errors.password}
        />

        <div className="flex items-center justify-end text-sm">
          <Link to="/forgot-password" className="text-cyan-neon hover:underline font-semibold">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold transition-all duration-300 disabled:opacity-70"
          style={{
            background: 'linear-gradient(135deg, #B026FF, #7A1FCC)',
            color: 'white',
          }}
          onMouseEnter={(e) => {
            if (!submitting) e.currentTarget.style.boxShadow = '0 0 24px rgba(176, 38, 255, 0.5)'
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
                className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
              />
              Logging in...
            </>
          ) : (
            <>
              Log In to Seller Dashboard
              <ArrowRight size={16} strokeWidth={2.5} />
            </>
          )}
        </button>

        <div className="relative flex items-center my-6">
          <div className="flex-1 h-px bg-bg-border" />
          <span className="px-4 text-[10px] font-mono uppercase tracking-widest text-ink-dim">
            Or continue with
          </span>
          <div className="flex-1 h-px bg-bg-border" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <SocialButton icon={Chrome} label="Google" />
          <SocialButton icon={Github} label="GitHub" />
        </div>

        <div className="text-center text-sm text-ink-muted pt-4">
          Want to start selling?{' '}
          <Link to="/signup/seller" className="text-mango font-semibold hover:underline">
            Apply as seller
          </Link>
        </div>

        <div className="text-center text-xs text-ink-dim pt-2">
          Just shopping?{' '}
          <Link to="/login/buyer" className="text-cyan-neon hover:underline">
            Buyer login →
          </Link>
        </div>
      </form>
    </AuthLayout>
  )
}

function SocialButton({ icon: Icon, label }) {
  return (
    <button
      type="button"
      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-bg-border bg-bg-card text-sm font-display font-semibold text-ink hover:border-cyan-neon/50 hover:bg-bg-elevated transition-all duration-200"
    >
      <Icon size={16} strokeWidth={2} />
      {label}
    </button>
  )
}
