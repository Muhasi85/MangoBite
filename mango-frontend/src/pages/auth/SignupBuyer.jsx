import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Mail, Lock, User, ArrowRight, Phone, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import AuthLayout from '../../components/layout/AuthLayout'
import AuthInput from '../../components/ui/AuthInput'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { message } from 'antd'
import { apiFetch, getApiErrorMessage, readApiResponse } from '../../config/api.js'

export default function SignupBuyer() {
  const navigate = useNavigate()
  const location = useLocation()
  const returnTo = location.state?.from
  const intent = location.state?.intent
  const [loading, setLoading ] = useState(false);
  const { login } = useAuth()
  const toast = useToast()
   const [form, setForm] = useState({
    userName: '', email: '', phoneNumber: '', password: '', confirmPassword: '', agree: false,
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const update = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }))
    setErrors((prev) => ({ ...prev, [k]: '' }))
  }

  // Password strength
  const passwordStrength = (() => {
    const p = form.password
    if (!p) return 0
    let score = 0
    if (p.length >= 8) score++
    if (/[A-Z]/.test(p)) score++
    if (/[0-9]/.test(p)) score++
    if (/[^A-Za-z0-9]/.test(p)) score++
    return score
  })()
  const strengthLabel = ['Too weak', 'Weak', 'Fair', 'Strong', 'Excellent'][passwordStrength]
  const strengthColor = ['#FF3D71', '#FF3D71', '#FFD60A', '#00E676', '#00E676'][passwordStrength]

  const handleSubmit = async (e) => {
  e.preventDefault();

  const newErrors = {};

  if (!form.userName) newErrors.userName = "Username is required";

  if (!form.email) {
    newErrors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    newErrors.email = "Enter a valid email";
  }

  if (!form.phoneNumber) {
    newErrors.phoneNumber = "Phone number is required";
  }

  if (!form.password) {
    newErrors.password = "Password is required";
  } else if (form.password.length < 6) {
    newErrors.password = "Password must be at least 6 characters";
  }

  if (form.password !== form.confirmPassword) {
    newErrors.confirmPassword = "Passwords do not match";
  }

  if (!form.agree) {
    newErrors.agree = "You must agree to the terms";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) return;

  try {
    setLoading(true);

    const res = await apiFetch(
      '/api/users/register',
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName: form.userName,
          email: form.email,
          phoneNumber: form.phoneNumber,
          password: form.password,
        }),
      }
    );

    const data = await readApiResponse(res);

    console.log("data", data);

    if (!res.ok) {
      setLoading(false);
      message.error(data.message || data.errMessage || "Registration failed");
      return;
    }

    setLoading(false);

    message.success(data.message || "Account created successfully");

    navigate("/login/buyer");
  } catch (err) {
    setLoading(false);
    console.error("Error:", err);
    message.error(getApiErrorMessage(err));
  }
};

  return (
    <AuthLayout
      side="buyer"
      title={intent === 'checkout' ? 'Create account to checkout' : 'Join MangoBite'}
      subtitle={
        intent === 'checkout'
          ? 'Your cart is waiting. Create an account in under a minute to complete your purchase.'
          : 'Create your buyer account in less than a minute'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <AuthInput
            label="Username"
            value={form.userName}
            onChange={(e) => update('userName', e.target.value)}
            placeholder="userName"
            autoComplete="userName"
            icon={User}
            required
            error={errors.userName}
          />

        <AuthInput
          label="Email Address"
          type="email"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          placeholder="you@example.com"
          icon={Mail}
          autoComplete="email"
          required
          error={errors.email}
        />

        <AuthInput
          label="Phone Number"
          id="phoneNumber"
          type="tel"
          value={form.phoneNumber}
          onChange={(e) => update('phoneNumber', e.target.value)}
          maxLength={10}
          placeholder="e.g. +91 9999999999"
          icon={Phone}
          autoComplete="tel"
          required
          error={errors.phoneNumber}
        />

        <div>
          <AuthInput
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => update('password', e.target.value)}
            placeholder="Min 6 characters"
            icon={Lock}
            autoComplete="new-password"
            required
            error={errors.password}
          />
          {form.password && !errors.password && (
            <div className="mt-2">
              <div className="flex items-center gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-1 flex-1 rounded-full transition-colors duration-200"
                    style={{
                      background: i < passwordStrength ? strengthColor : 'rgba(35, 35, 58, 1)',
                    }}
                  />
                ))}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-widest mt-1.5" style={{ color: strengthColor }}>
                {strengthLabel}
              </div>
            </div>
          )}
        </div>

        <AuthInput
          label="Confirm Password"
          type="password"
          value={form.confirmPassword}
          onChange={(e) => update('confirmPassword', e.target.value)}
          placeholder="Re-enter password"
          icon={Lock}
          autoComplete="new-password"
          required
          error={errors.confirmPassword}
        />

        <label className="flex items-start gap-2.5 cursor-none pt-2">
          <input
            type="checkbox"
            checked={form.agree}
            onChange={(e) => update('agree', e.target.checked)}
            className="w-4 h-4 accent-cyan-neon mt-0.5"
          />
          <span className="text-xs text-ink-muted leading-snug">
            I agree to MangoBite's{' '}
            <Link to="/terms" className="text-cyan-neon hover:underline">Terms of Service</Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-cyan-neon hover:underline">Privacy Policy</Link>
          </span>
        </label>
        {errors.agree && (
          <span className="text-[11px] text-red-400 font-mono">{errors.agree}</span>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold transition-all duration-300 disabled:opacity-70 mt-4"
          style={{
            background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
            color: '#07070C',
          }}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.boxShadow = '0 0 24px rgba(255, 214, 10, 0.5)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          {loading ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-4 h-4 border-2 border-bg-base/30 border-t-bg-base rounded-full"
              />
              Creating account...
            </>
          ) : (
            <>
              Create Account
              <ArrowRight size={16} strokeWidth={2.5} />
            </>
          )}
        </button>

        <div className="text-center text-sm text-ink-muted pt-2">
          Already have an account?{' '}
          <Link to="/login/buyer" state={location.state} className="text-mango font-semibold hover:underline">
            Log in instead
          </Link>
        </div>

        <div className="text-center text-xs text-ink-dim">
          Want to sell? Become a{' '}
          <Link to="/signup/seller" className="text-cyan-neon hover:underline">
            seller →
          </Link>
        </div>
      </form>
    </AuthLayout>
  )
}
