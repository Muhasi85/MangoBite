import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react'
import { motion } from 'framer-motion'
import AuthLayout from '../../components/layout/AuthLayout'
import AuthInput from '../../components/ui/AuthInput'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { message } from 'antd';
import { useDispatch } from 'react-redux';
import { signinStart, signinSuccess, signinFailure } from '../../Redux/user/userSlice.js';
import { apiFetch, getApiErrorMessage, readApiResponse } from '../../config/api.js';

export default function LoginBuyer() {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const location = useLocation()
  const returnTo = location.state?.from
  const intent = location.state?.intent
  const { login } = useAuth()
  const toast = useToast()
  const [loading, setLoading ] = useState(false);
  const [remember, setRemember] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

   const [formData, setFormData] = useState({
    email:'',
    password:''
  })

 // console.log("form Data : ",formData )
 const handleSubmit = async(e) => {

    e.preventDefault()
    const newErrors = {}
    if (!formData.email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter a valid email'
    if (!formData.password) newErrors.password = 'Password is required'
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    try{
      setLoading(true)
      dispatch(signinStart())
      const res = await apiFetch('/api/users/login',{
  method:'POST',
  headers:{
    'Content-Type':'application/json',
  },
  body:JSON.stringify(formData),
})

      const data = await readApiResponse(res);

if (!res.ok) {
  dispatch(signinFailure(data.message || data.errMessage || 'Login failed'));
  message.error(data.message || data.errMessage || "Login failed");
  setLoading(false);
  return;
}
      setLoading(false);
      dispatch(signinSuccess(data))
      console.log("data : ", data)
    
      login('buyer', {
        name: data?.username || data?.userName || data?.name || formData.email.split('@')[0],
        email: data?.email || formData.email,
        avatar: (data?.username || data?.userName || data?.name || formData.email)[0]?.toUpperCase() || 'B',
      })

      message.success(`Login Successfully ${data?.username || ''}`);
      navigate('/dashboard');
    }
    catch(err){
      const errorMessage = getApiErrorMessage(err);
      dispatch(signinFailure(errorMessage));
      message.error(errorMessage);
      setLoading(false);
    }
   
  }


  return (
    <AuthLayout
      side="buyer"
      title={intent === 'checkout' ? 'Log in to checkout' : 'Welcome back, machi 👋'}
      subtitle={
        intent === 'checkout'
          ? 'Your cart is waiting. Log in to complete your purchase.'
          : 'Log in to your buyer account to continue shopping'
      }
    >
     <form onSubmit={handleSubmit} className="space-y-4">
        <AuthInput
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={(e) => { setFormData({ ...formData, email: e.target.value }); setErrors({ ...errors, email: '' }) }}
          placeholder="you@example.com"
          icon={Mail}
          autoComplete="email"
          required
          error={errors.email}
        />
        <AuthInput
          label="Password"
          type="password"
          value={formData.password}
          onChange={(e) => { setFormData({ ...formData, password: e.target.value }); setErrors({ ...errors, password: '' }) }}
          placeholder="Enter your password"
          icon={Lock}
          autoComplete="current-password"
          required
          error={errors.password}
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-none">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 accent-cyan-neon"
            />
            <span className="text-ink-muted">Remember me</span>
          </label>
          <Link to="/forgot-password" className="text-cyan-neon hover:underline font-semibold">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold transition-all duration-300 disabled:opacity-70"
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
              Logging in...
            </>
          ) : (
            <>
              Log In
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
          New to MangoBite?{' '}
          <Link
            to="/signup/buyer"
            state={location.state}
            className="text-mango font-semibold hover:underline"
          >
            Create an account
          </Link>
        </div>

        <div className="text-center text-xs text-ink-dim pt-2">
          Are you a seller?{' '}
          <Link to="/login/seller" className="text-cyan-neon hover:underline">
            Seller login →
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
