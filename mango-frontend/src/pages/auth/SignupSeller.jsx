import { useState, useMemo, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Mail, Phone, FileText, Building2, MapPin, Banknote, CheckCircle2,
  ArrowRight, ArrowLeft, Upload, Check, Truck, Package, ShieldCheck,
  Lock, AlertCircle, Loader2, ChevronDown,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import AuthLayout from '../../components/layout/AuthLayout'
import AuthInput from '../../components/ui/AuthInput'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

// ============================================================================
// Step definitions
// ============================================================================
const STEPS = [
  { id: 1, key: 'email',     label: 'Email',     icon: Mail },
  { id: 2, key: 'phone',     label: 'Phone',     icon: Phone },
  { id: 3, key: 'tax',       label: 'Tax',       icon: FileText },
  { id: 4, key: 'store',     label: 'Store',     icon: Building2 },
  { id: 5, key: 'shipping',  label: 'Shipping',  icon: MapPin },
  { id: 6, key: 'bank',      label: 'Bank',      icon: Banknote },
  { id: 7, key: 'review',    label: 'Review',    icon: CheckCircle2 },
]

const STORE_CATEGORIES = [
  'Home Appliances & Solar Panels',
  'Fruits',
  'Food',
  'Organic',
  'Drug & Healthcare',
  'Juice',
  'Toys',
  'Baby Dress',
  'Party Items',
  'Ladies Cosmetic',
]

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Puducherry', 'Chandigarh', 'Jammu & Kashmir',
]

// Generates a random 6-digit OTP (frontend-only simulation)
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString()

// ============================================================================
// Main wizard component
// ============================================================================
export default function SignupSeller() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const toast = useToast()

  const [step, setStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // Same OTP shared across email + phone verification (as user requested)
  const [otp, setOtp] = useState(null)

  const [form, setForm] = useState({
    // Step 1: Email
    email: '',
    emailVerified: false,
    emailOtpSent: false,
    emailOtpInput: '',
    // Step 2: Phone
    phone: '',
    phoneVerified: false,
    phoneOtpSent: false,
    phoneOtpInput: '',
    // Step 3: Tax
    taxType: 'gstin', // 'gstin' or 'pan'
    taxNumber: '',
    taxDocument: null, // { name, size, url }
    // Step 4: Store
    storeName: '',
    storeCategory: '',
    // Step 5: Shipping & Pickup
    pickupAddressLine: '',
    pickupCity: '',
    pickupState: '',
    pickupPincode: '',
    deliveryMethod: '', // 'self' or 'mangobite'
    // Step 6: Bank
    accountHolder: '',
    accountNumber: '',
    confirmAccountNumber: '',
    ifsc: '',
    bankName: '',
  })

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const goNext = () => {
    if (step < STEPS.length) setStep(step + 1)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const goBack = () => {
    if (step > 1) setStep(step - 1)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Submit application for approval
  const handleSubmit = () => {
    setSubmitting(true)
    setTimeout(() => {
      toast.success(
        'Application Submitted!',
        'Your seller account is under review. We\'ll email you within 24-48 hours.',
        { duration: 6000 }
      )
      setSubmitted(true)
      setSubmitting(false)
      // Log them in as a seller (pending approval status)
      setTimeout(() => {
        login('seller', {
          name: form.storeName,
          email: form.email,
          phone: form.phone,
          status: 'pending_approval',
        })
        navigate('/seller/dashboard')
      }, 2500)
    }, 1500)
  }

  return (
    <AuthLayout
      side="seller"
      title="Become a Seller"
      subtitle="Complete the onboarding to start selling on MangoBite."
    >
      <div className="space-y-7">
        <Stepper currentStep={step} />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
          >
            {step === 1 && (
              <EmailStep
                form={form}
                update={update}
                otp={otp}
                setOtp={setOtp}
                toast={toast}
                onNext={goNext}
              />
            )}
            {step === 2 && (
              <PhoneStep
                form={form}
                update={update}
                otp={otp}
                toast={toast}
                onBack={goBack}
                onNext={goNext}
              />
            )}
            {step === 3 && (
              <TaxStep
                form={form}
                update={update}
                toast={toast}
                onBack={goBack}
                onNext={goNext}
              />
            )}
            {step === 4 && (
              <StoreStep
                form={form}
                update={update}
                onBack={goBack}
                onNext={goNext}
              />
            )}
            {step === 5 && (
              <ShippingStep
                form={form}
                update={update}
                onBack={goBack}
                onNext={goNext}
              />
            )}
            {step === 6 && (
              <BankStep
                form={form}
                update={update}
                onBack={goBack}
                onNext={goNext}
              />
            )}
            {step === 7 && (
              <ReviewStep
                form={form}
                onBack={goBack}
                onSubmit={handleSubmit}
                submitting={submitting}
                submitted={submitted}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer login link */}
        <div className="text-center text-sm text-ink-muted pt-2 border-t border-bg-border">
          <span>Already a seller? </span>
          <Link to="/login/seller" className="text-cyan-neon font-semibold hover:underline">
            Log in
          </Link>
        </div>
      </div>
    </AuthLayout>
  )
}

// ============================================================================
// Stepper (visual progress)
// ============================================================================
function Stepper({ currentStep }) {
  return (
    <div className="relative">
      <div className="flex items-center justify-between gap-1">
        {STEPS.map((s, idx) => {
          const Icon = s.icon
          const isDone = currentStep > s.id
          const isCurrent = currentStep === s.id
          return (
            <div key={s.id} className="flex-1 flex flex-col items-center min-w-0">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold transition-all duration-300"
                style={{
                  background: isDone
                    ? 'linear-gradient(135deg, #FFD60A, #F2B807)'
                    : isCurrent
                      ? 'rgba(0, 240, 255, 0.15)'
                      : 'var(--bg-card)',
                  color: isDone ? '#07070C' : isCurrent ? '#00F0FF' : 'var(--ink-dim)',
                  border: isCurrent ? '2px solid #00F0FF' : '1px solid var(--bg-border)',
                  boxShadow: isCurrent ? '0 0 16px rgba(0, 240, 255, 0.3)' : 'none',
                }}
              >
                {isDone ? <Check size={14} strokeWidth={3} /> : <Icon size={14} strokeWidth={2.5} />}
              </div>
              <span
                className="mt-1.5 text-[9px] font-mono uppercase tracking-widest hidden sm:block truncate w-full text-center"
                style={{
                  color: isCurrent ? '#00F0FF' : isDone ? 'var(--ink)' : 'var(--ink-dim)',
                }}
              >
                {s.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ============================================================================
// Step 1: Email + OTP
// ============================================================================
function EmailStep({ form, update, otp, setOtp, toast, onNext }) {
  const [sendingOtp, setSendingOtp] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false)

  const validEmail = /\S+@\S+\.\S+/.test(form.email)

  const sendOtp = () => {
    if (!validEmail) return
    setSendingOtp(true)
    setTimeout(() => {
      const newOtp = generateOtp()
      setOtp(newOtp)
      update('emailOtpSent', true)
      toast.success(
        'OTP Sent',
        `A 6-digit OTP has been sent to ${form.email}. For testing: ${newOtp}`,
        { duration: 8000 }
      )
      setSendingOtp(false)
    }, 900)
  }

  const verifyOtp = () => {
    if (form.emailOtpInput.length !== 6) return
    setVerifyingOtp(true)
    setTimeout(() => {
      if (form.emailOtpInput === otp) {
        update('emailVerified', true)
        toast.success('Email Verified', 'Your email has been confirmed.', { duration: 2500 })
        setVerifyingOtp(false)
        setTimeout(onNext, 600)
      } else {
        toast.error('Invalid OTP', 'The OTP you entered is incorrect. Please try again.', { duration: 3000 })
        setVerifyingOtp(false)
      }
    }, 700)
  }

  return (
    <div className="space-y-5">
      <StepHeader
        icon={Mail}
        title="Verify Your Email"
        subtitle="We'll send a 6-digit OTP to your business email address."
      />

      <div className="flex flex-col sm:flex-row gap-2 items-end">
        <div className="flex-1 w-full">
          <AuthInput
            label="Email Address"
            type="email"
            icon={Mail}
            value={form.email}
            onChange={(e) => {
              update('email', e.target.value)
              update('emailVerified', false)
              update('emailOtpSent', false)
              update('emailOtpInput', '')
            }}
            placeholder="seller@example.com"
            required
            autoComplete="email"
          />
        </div>
        <button
          type="button"
          onClick={sendOtp}
          disabled={!validEmail || form.emailVerified || sendingOtp}
          className="sm:w-32 px-5 py-3 rounded-xl font-display font-bold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          style={{
            background: form.emailVerified
              ? 'linear-gradient(135deg, #00E676, #00C853)'
              : 'linear-gradient(135deg, #00F0FF, #00C2D9)',
            color: '#07070C',
          }}
        >
          {form.emailVerified ? (
            <><Check size={14} strokeWidth={3} /> Verified</>
          ) : sendingOtp ? (
            <><Loader2 size={14} className="animate-spin" /> Sending</>
          ) : form.emailOtpSent ? (
            'Resend'
          ) : (
            'Verify'
          )}
        </button>
      </div>

      {form.emailOtpSent && !form.emailVerified && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1.5"
        >
          <div className="flex flex-col sm:flex-row gap-2 items-end">
            <div className="flex-1 w-full">
              <AuthInput
                label="Enter 6-digit OTP"
                type="text"
                icon={ShieldCheck}
                value={form.emailOtpInput}
                onChange={(e) => update('emailOtpInput', e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="123456"
              />
            </div>
            <button
              type="button"
              onClick={verifyOtp}
              disabled={form.emailOtpInput.length !== 6 || verifyingOtp}
              className="sm:w-32 px-5 py-3 rounded-xl font-display font-bold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              style={{
                background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
                color: '#07070C',
              }}
            >
              {verifyingOtp ? <><Loader2 size={14} className="animate-spin" /> Checking</> : 'Confirm'}
            </button>
          </div>
          <div className="text-[11px] text-ink-dim">OTP expires in 10 minutes</div>
        </motion.div>
      )}

      <NavButtons onlyNext disabled={!form.emailVerified} onNext={onNext} />
    </div>
  )
}

// ============================================================================
// Step 2: Phone + OTP
// ============================================================================
function PhoneStep({ form, update, otp, toast, onBack, onNext }) {
  const [sendingOtp, setSendingOtp] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false)

  const validPhone = /^[6-9]\d{9}$/.test(form.phone)

  const sendOtp = () => {
    if (!validPhone) return
    setSendingOtp(true)
    setTimeout(() => {
      update('phoneOtpSent', true)
      toast.success(
        'OTP Sent',
        `A 6-digit OTP has been sent to +91 ${form.phone}. For testing, use the same OTP: ${otp}`,
        { duration: 8000 }
      )
      setSendingOtp(false)
    }, 900)
  }

  const verifyOtp = () => {
    if (form.phoneOtpInput.length !== 6) return
    setVerifyingOtp(true)
    setTimeout(() => {
      if (form.phoneOtpInput === otp) {
        update('phoneVerified', true)
        toast.success('Phone Verified', 'Your phone number has been confirmed.', { duration: 2500 })
        setVerifyingOtp(false)
        setTimeout(onNext, 600)
      } else {
        toast.error('Invalid OTP', 'The OTP you entered is incorrect. Please try again.', { duration: 3000 })
        setVerifyingOtp(false)
      }
    }, 700)
  }

  return (
    <div className="space-y-5">
      <StepHeader
        icon={Phone}
        title="Verify Your Phone"
        subtitle="We'll send the same OTP to your mobile number for verification."
      />

      <div className="flex flex-col sm:flex-row gap-2 items-end">
        <div className="flex-1 w-full">
          <AuthInput
            label="Mobile Number (10 digits)"
            type="tel"
            icon={Phone}
            value={form.phone}
            onChange={(e) => {
              update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))
              update('phoneVerified', false)
              update('phoneOtpSent', false)
              update('phoneOtpInput', '')
            }}
            placeholder="9876543210"
            required
            autoComplete="tel"
          />
        </div>
        <button
          type="button"
          onClick={sendOtp}
          disabled={!validPhone || form.phoneVerified || sendingOtp}
          className="sm:w-32 px-5 py-3 rounded-xl font-display font-bold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          style={{
            background: form.phoneVerified
              ? 'linear-gradient(135deg, #00E676, #00C853)'
              : 'linear-gradient(135deg, #00F0FF, #00C2D9)',
            color: '#07070C',
          }}
        >
          {form.phoneVerified ? (
            <><Check size={14} strokeWidth={3} /> Verified</>
          ) : sendingOtp ? (
            <><Loader2 size={14} className="animate-spin" /> Sending</>
          ) : form.phoneOtpSent ? (
            'Resend'
          ) : (
            'Verify'
          )}
        </button>
      </div>

      {form.phoneOtpSent && !form.phoneVerified && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1.5"
        >
          <div className="flex flex-col sm:flex-row gap-2 items-end">
            <div className="flex-1 w-full">
              <AuthInput
                label="Enter 6-digit OTP"
                type="text"
                icon={ShieldCheck}
                value={form.phoneOtpInput}
                onChange={(e) => update('phoneOtpInput', e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="123456"
              />
            </div>
            <button
              type="button"
              onClick={verifyOtp}
              disabled={form.phoneOtpInput.length !== 6 || verifyingOtp}
              className="sm:w-32 px-5 py-3 rounded-xl font-display font-bold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              style={{
                background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
                color: '#07070C',
              }}
            >
              {verifyingOtp ? <><Loader2 size={14} className="animate-spin" /> Checking</> : 'Confirm'}
            </button>
          </div>
          <div className="text-[11px] text-ink-dim">
            Same OTP as email — check the toast for testing
          </div>
        </motion.div>
      )}

      <NavButtons onBack={onBack} onNext={onNext} disabled={!form.phoneVerified} />
    </div>
  )
}

// ============================================================================
// Step 3: Tax (GSTIN or PAN) + mandatory document upload
// ============================================================================
function TaxStep({ form, update, toast, onBack, onNext }) {
  const fileInputRef = useRef(null)

  const taxRegex = form.taxType === 'gstin'
    ? /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/
    : /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/

  const taxValid = taxRegex.test(form.taxNumber.toUpperCase())
  const canProceed = taxValid && form.taxDocument

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File too large', 'Please upload a document under 5MB', { duration: 3500 })
      return
    }
    const allowed = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg']
    if (!allowed.includes(file.type)) {
      toast.error('Invalid file type', 'Only PDF, PNG, or JPG accepted', { duration: 3500 })
      return
    }
    update('taxDocument', {
      name: file.name,
      size: file.size,
      type: file.type,
      url: URL.createObjectURL(file),
    })
    toast.success('Document Uploaded', file.name, { duration: 2500 })
  }

  return (
    <div className="space-y-5">
      <StepHeader
        icon={FileText}
        title="Tax Details"
        subtitle="Provide your GSTIN or PAN, along with a supporting document."
      />

      {/* GSTIN / PAN toggle */}
      <div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2">
          Document Type
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { key: 'gstin', label: 'GSTIN', sub: 'For registered businesses' },
            { key: 'pan',   label: 'PAN',   sub: 'For individual sellers' },
          ].map((opt) => {
            const selected = form.taxType === opt.key
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  update('taxType', opt.key)
                  update('taxNumber', '')
                }}
                className="text-left p-3 rounded-xl border-2 transition-all duration-200"
                style={{
                  background: selected ? 'rgba(0, 240, 255, 0.08)' : 'var(--bg-card)',
                  borderColor: selected ? '#00F0FF' : 'var(--bg-border)',
                }}
              >
                <div className="font-display font-bold text-sm text-ink">{opt.label}</div>
                <div className="text-[10px] text-ink-muted mt-0.5">{opt.sub}</div>
              </button>
            )
          })}
        </div>
      </div>

      <AuthInput
        label={form.taxType === 'gstin' ? 'GSTIN' : 'PAN'}
        icon={FileText}
        value={form.taxNumber}
        onChange={(e) => update('taxNumber', e.target.value.toUpperCase().slice(0, form.taxType === 'gstin' ? 15 : 10))}
        placeholder={form.taxType === 'gstin' ? '22AAAAA0000A1Z5' : 'ABCDE1234F'}
        required
        hint={form.taxType === 'gstin'
          ? '15-character GSTIN (e.g. 22AAAAA0000A1Z5)'
          : '10-character PAN (e.g. ABCDE1234F)'}
        error={form.taxNumber && !taxValid ? `Invalid ${form.taxType.toUpperCase()} format` : ''}
      />

      {/* File upload (mandatory) */}
      <div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1">
          Supporting Document <span className="text-mango">*</span>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.png,.jpg,.jpeg"
          onChange={handleFileChange}
          className="hidden"
        />
        {form.taxDocument ? (
          <div
            className="rounded-xl p-4 flex items-center gap-3 border"
            style={{
              background: 'rgba(0, 230, 118, 0.06)',
              borderColor: 'rgba(0, 230, 118, 0.3)',
            }}
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(0, 230, 118, 0.15)' }}
            >
              <Check size={18} className="text-emerald-400" strokeWidth={2.5} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-display font-semibold text-ink truncate">
                {form.taxDocument.name}
              </div>
              <div className="text-[11px] text-ink-muted">
                {(form.taxDocument.size / 1024).toFixed(1)} KB — Uploaded
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                update('taxDocument', null)
                if (fileInputRef.current) fileInputRef.current.value = ''
              }}
              className="text-xs text-ink-muted hover:text-cyan-neon transition-colors"
            >
              Replace
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full p-6 rounded-xl border-2 border-dashed transition-all duration-200 flex flex-col items-center gap-2 hover:border-cyan-neon"
            style={{
              background: 'var(--bg-card)',
              borderColor: 'var(--bg-border)',
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{
                background: 'rgba(0, 240, 255, 0.1)',
                border: '1px solid rgba(0, 240, 255, 0.3)',
              }}
            >
              <Upload size={20} className="text-cyan-neon" />
            </div>
            <div className="text-sm font-display font-semibold text-ink">
              Click to upload document
            </div>
            <div className="text-[11px] text-ink-muted">
              PDF, PNG, JPG — max 5MB
            </div>
          </button>
        )}
      </div>

      <NavButtons onBack={onBack} onNext={onNext} disabled={!canProceed} />
    </div>
  )
}

// ============================================================================
// Step 4: Store name + category
// ============================================================================
function StoreStep({ form, update, onBack, onNext }) {
  const canProceed = form.storeName.trim().length >= 2 && form.storeCategory

  return (
    <div className="space-y-5">
      <StepHeader
        icon={Building2}
        title="Store Details"
        subtitle="Tell us about your storefront."
      />

      <AuthInput
        label="Store Name"
        icon={Building2}
        value={form.storeName}
        onChange={(e) => update('storeName', e.target.value)}
        placeholder="e.g. Anbu Organics"
        required
        hint="This name will be visible to buyers on your products."
      />

      <div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2">
          Store Category <span className="text-mango">*</span>
        </div>
        <SelectField
          value={form.storeCategory}
          onChange={(v) => update('storeCategory', v)}
          options={STORE_CATEGORIES}
          placeholder="Choose a category"
        />
        <div className="text-[11px] text-ink-dim mt-1.5">
          You can add more categories later from your seller dashboard.
        </div>
      </div>

      <NavButtons onBack={onBack} onNext={onNext} disabled={!canProceed} />
    </div>
  )
}

// ============================================================================
// Step 5: Shipping & Pickup
// ============================================================================
function ShippingStep({ form, update, onBack, onNext }) {
  const addressValid =
    form.pickupAddressLine.trim().length > 5 &&
    form.pickupCity.trim() &&
    form.pickupState &&
    /^\d{6}$/.test(form.pickupPincode)
  const canProceed = addressValid && form.deliveryMethod

  return (
    <div className="space-y-5">
      <StepHeader
        icon={MapPin}
        title="Shipping & Pickup"
        subtitle="Where should we collect your goods, and how will they reach customers?"
      />

      {/* Pickup address */}
      <div
        className="rounded-2xl p-4 border space-y-3"
        style={{
          background: 'var(--bg-card)',
          borderColor: 'var(--bg-border)',
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(0, 240, 255, 0.15)', border: '1px solid rgba(0, 240, 255, 0.4)' }}
          >
            <Package size={14} className="text-cyan-neon" />
          </div>
          <div className="font-display font-bold text-sm text-ink">Pickup Address</div>
        </div>
        <div className="text-[11px] text-ink-muted -mt-1">
          MangoBite will collect goods from this address.
        </div>

        <AuthInput
          label="Street Address"
          icon={MapPin}
          value={form.pickupAddressLine}
          onChange={(e) => update('pickupAddressLine', e.target.value)}
          placeholder="House no, street, area, landmark"
          required
        />
        <div className="grid grid-cols-2 gap-3">
          <AuthInput
            label="City"
            value={form.pickupCity}
            onChange={(e) => update('pickupCity', e.target.value)}
            placeholder="Chennai"
            required
          />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1">
              State <span className="text-mango">*</span>
            </div>
            <SelectField
              value={form.pickupState}
              onChange={(v) => update('pickupState', v)}
              options={INDIAN_STATES}
              placeholder="Select state"
            />
          </div>
        </div>
        <AuthInput
          label="Pincode"
          value={form.pickupPincode}
          onChange={(e) => update('pickupPincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
          placeholder="600096"
          required
        />
      </div>

      {/* Delivery method */}
      <div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2">
          Delivery Method <span className="text-mango">*</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            {
              key: 'self',
              icon: Truck,
              label: 'Self Delivery',
              desc: 'You handle the shipping. You retain higher margins.',
              color: '#FFD60A',
            },
            {
              key: 'mangobite',
              icon: Package,
              label: 'MangoBite Logistics',
              desc: 'We pick up and deliver. Small fee per order.',
              color: '#00F0FF',
            },
          ].map((opt) => {
            const Icon = opt.icon
            const selected = form.deliveryMethod === opt.key
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => update('deliveryMethod', opt.key)}
                className="text-left p-4 rounded-xl border-2 transition-all duration-200"
                style={{
                  background: selected ? `${opt.color}10` : 'var(--bg-card)',
                  borderColor: selected ? opt.color : 'var(--bg-border)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-2"
                  style={{ background: `${opt.color}15`, border: `1px solid ${opt.color}40` }}
                >
                  <Icon size={18} style={{ color: opt.color }} strokeWidth={2.2} />
                </div>
                <div className="font-display font-bold text-sm text-ink">{opt.label}</div>
                <div className="text-[11px] text-ink-muted mt-1">{opt.desc}</div>
              </button>
            )
          })}
        </div>
      </div>

      <NavButtons onBack={onBack} onNext={onNext} disabled={!canProceed} />
    </div>
  )
}

// ============================================================================
// Step 6: Bank details
// ============================================================================
function BankStep({ form, update, onBack, onNext }) {
  const ifscValid = /^[A-Z]{4}0[A-Z0-9]{6}$/.test(form.ifsc.toUpperCase())
  const acctMatches = form.accountNumber && form.accountNumber === form.confirmAccountNumber
  const canProceed =
    form.accountHolder.trim().length >= 2 &&
    /^\d{9,18}$/.test(form.accountNumber) &&
    acctMatches &&
    ifscValid &&
    form.bankName.trim().length >= 2

  return (
    <div className="space-y-5">
      <StepHeader
        icon={Banknote}
        title="Bank Details"
        subtitle="We use this to send payouts. Your details are encrypted."
      />

      <AuthInput
        label="Account Holder Name"
        icon={Banknote}
        value={form.accountHolder}
        onChange={(e) => update('accountHolder', e.target.value)}
        placeholder="As per bank records"
        required
      />
      <AuthInput
        label="Account Number"
        value={form.accountNumber}
        onChange={(e) => update('accountNumber', e.target.value.replace(/\D/g, '').slice(0, 18))}
        placeholder="9-18 digits"
        required
      />
      <AuthInput
        label="Confirm Account Number"
        value={form.confirmAccountNumber}
        onChange={(e) => update('confirmAccountNumber', e.target.value.replace(/\D/g, '').slice(0, 18))}
        placeholder="Re-enter for verification"
        required
        error={form.confirmAccountNumber && !acctMatches ? 'Account numbers do not match' : ''}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <AuthInput
          label="IFSC Code"
          value={form.ifsc}
          onChange={(e) => update('ifsc', e.target.value.toUpperCase().slice(0, 11))}
          placeholder="HDFC0001234"
          required
          error={form.ifsc && !ifscValid ? 'Invalid IFSC format' : ''}
        />
        <AuthInput
          label="Bank Name"
          value={form.bankName}
          onChange={(e) => update('bankName', e.target.value)}
          placeholder="e.g. HDFC Bank"
          required
        />
      </div>

      <div
        className="rounded-xl p-3 flex items-start gap-2 text-[11px]"
        style={{
          background: 'rgba(0, 240, 255, 0.06)',
          border: '1px solid rgba(0, 240, 255, 0.2)',
        }}
      >
        <Lock size={12} className="text-cyan-neon mt-0.5 flex-shrink-0" />
        <span className="text-ink-muted">
          Bank details are stored with 256-bit encryption. Used only for verified payouts.
        </span>
      </div>

      <NavButtons onBack={onBack} onNext={onNext} disabled={!canProceed} />
    </div>
  )
}

// ============================================================================
// Step 7: Review + Submit for Approval
// ============================================================================
function ReviewStep({ form, onBack, onSubmit, submitting, submitted }) {
  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8 space-y-4"
      >
        <div
          className="w-20 h-20 rounded-full mx-auto flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #00E676, #00C853)',
            boxShadow: '0 0 32px rgba(0, 230, 118, 0.4)',
          }}
        >
          <Check size={36} strokeWidth={3} className="text-white" />
        </div>
        <h3 className="font-display font-bold text-2xl text-ink">Application Submitted!</h3>
        <p className="text-ink-muted max-w-md mx-auto">
          Your seller account is now under review. Our team will email you within 24-48 hours with
          the approval status. Redirecting to your dashboard...
        </p>
      </motion.div>
    )
  }

  return (
    <div className="space-y-5">
      <StepHeader
        icon={CheckCircle2}
        title="Review & Submit"
        subtitle="Confirm your details before sending the application for approval."
      />

      <div className="space-y-2">
        <ReviewRow label="Email" value={form.email} />
        <ReviewRow label="Phone" value={`+91 ${form.phone}`} />
        <ReviewRow
          label={form.taxType === 'gstin' ? 'GSTIN' : 'PAN'}
          value={form.taxNumber}
        />
        <ReviewRow label="Document" value={form.taxDocument?.name || '—'} />
        <ReviewRow label="Store Name" value={form.storeName} />
        <ReviewRow label="Category" value={form.storeCategory} />
        <ReviewRow
          label="Pickup Address"
          value={`${form.pickupAddressLine}, ${form.pickupCity}, ${form.pickupState} - ${form.pickupPincode}`}
        />
        <ReviewRow
          label="Delivery"
          value={form.deliveryMethod === 'self' ? 'Self Delivery' : 'MangoBite Logistics'}
        />
        <ReviewRow label="Bank" value={`${form.bankName} — A/c ${'•'.repeat(Math.max(0, form.accountNumber.length - 4))}${form.accountNumber.slice(-4)}`} />
        <ReviewRow label="IFSC" value={form.ifsc} />
      </div>

      <div
        className="rounded-xl p-3 flex items-start gap-2 text-[11px]"
        style={{
          background: 'rgba(255, 214, 10, 0.06)',
          border: '1px solid rgba(255, 214, 10, 0.25)',
        }}
      >
        <AlertCircle size={12} className="text-mango mt-0.5 flex-shrink-0" />
        <span className="text-ink-muted">
          By submitting, you agree to MangoBite's <span className="text-ink font-semibold">Seller Terms</span>{' '}
          and confirm that all information provided is accurate.
        </span>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onBack}
          disabled={submitting}
          className="px-5 py-3 rounded-xl font-display font-bold text-sm transition-all duration-200 disabled:opacity-50"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--bg-border)',
            color: 'var(--ink)',
          }}
        >
          <ArrowLeft size={14} className="inline mr-1" />
          Back
        </button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={submitting}
          className="flex-1 px-5 py-3 rounded-xl font-display font-bold text-sm transition-all duration-200 disabled:opacity-70 flex items-center justify-center gap-2"
          style={{
            background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
            color: '#07070C',
            boxShadow: '0 0 24px rgba(255, 214, 10, 0.3)',
          }}
        >
          {submitting ? (
            <><Loader2 size={14} className="animate-spin" /> Submitting...</>
          ) : (
            <>Submit for Approval <ArrowRight size={14} strokeWidth={2.5} /></>
          )}
        </button>
      </div>
    </div>
  )
}

// ============================================================================
// Shared helpers
// ============================================================================
function StepHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(0, 240, 255, 0.12)', border: '1px solid rgba(0, 240, 255, 0.3)' }}
      >
        <Icon size={18} className="text-cyan-neon" />
      </div>
      <div>
        <h3 className="font-display font-bold text-lg text-ink leading-tight">{title}</h3>
        {subtitle && <p className="text-sm text-ink-muted mt-0.5">{subtitle}</p>}
      </div>
    </div>
  )
}

function ReviewRow({ label, value }) {
  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 p-3 rounded-lg border"
      style={{ background: 'var(--bg-card)', borderColor: 'var(--bg-border)' }}
    >
      <span className="text-[10px] font-mono uppercase tracking-widest text-ink-muted">
        {label}
      </span>
      <span className="text-sm text-ink font-display font-semibold break-words">{value || '—'}</span>
    </div>
  )
}

function NavButtons({ onBack, onNext, disabled, onlyNext }) {
  return (
    <div className="flex gap-2 pt-2">
      {!onlyNext && (
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-3 rounded-xl font-display font-bold text-sm transition-all duration-200"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--bg-border)',
            color: 'var(--ink)',
          }}
        >
          <ArrowLeft size={14} className="inline mr-1" />
          Back
        </button>
      )}
      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        className="flex-1 px-5 py-3 rounded-xl font-display font-bold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        style={{
          background: disabled
            ? 'var(--bg-card)'
            : 'linear-gradient(135deg, #FFD60A, #F2B807)',
          color: disabled ? 'var(--ink-dim)' : '#07070C',
          border: disabled ? '1px solid var(--bg-border)' : 'none',
        }}
      >
        Continue
        <ArrowRight size={14} strokeWidth={2.5} />
      </button>
    </div>
  )
}

// Custom select with theme-aware styling
// ============================================================================
// Custom Dropdown — replaces native <select> with a MangoBite-themed picker.
// Features: click-outside-close, Esc to close, hover highlight, theme-aware.
// API matches the old SelectField: { value, onChange, options, placeholder }
// ============================================================================
function SelectField({ value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false)
  const [openUp, setOpenUp] = useState(false)
  const wrapperRef = useRef(null)
  const triggerRef = useRef(null)

  // Decide whether to open upward when there isn't enough room below
  useEffect(() => {
    if (!open || !triggerRef.current) return
    const rect = triggerRef.current.getBoundingClientRect()
    const spaceBelow = window.innerHeight - rect.bottom
    const spaceAbove = rect.top
    // Approx panel height (max-h + a touch of padding); fits ~6 items at 40px each
    const panelHeight = 240
    setOpenUp(spaceBelow < panelHeight && spaceAbove > spaceBelow)
  }, [open])

  // Close on click outside
  useEffect(() => {
    if (!open) return
    const onDocClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const selectedLabel = value || placeholder
  const hasValue = !!value

  return (
    <div ref={wrapperRef} className="relative">
      {/* Trigger button — looks like an input */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="auth-input w-full text-left flex items-center justify-between gap-2"
        style={{
          paddingRight: '14px',
          borderColor: open ? '#00F0FF' : undefined,
          boxShadow: open ? '0 0 0 3px rgba(0, 240, 255, 0.1)' : undefined,
        }}
      >
        <span
          className="truncate"
          style={{ color: hasValue ? undefined : 'var(--ink-dim)' }}
        >
          {selectedLabel}
        </span>
        <ChevronDown
          size={14}
          strokeWidth={2.5}
          className="flex-shrink-0 transition-transform duration-200"
          style={{
            color: open ? '#00F0FF' : 'var(--ink-muted)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      {/* Dropdown panel — flips above the trigger if not enough room below */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: openUp ? 8 : -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: openUp ? 8 : -8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 rounded-xl overflow-hidden z-50 dropdown-panel"
            style={
              openUp
                ? { bottom: 'calc(100% + 8px)' }
                : { top: 'calc(100% + 8px)' }
            }
          >
            <div className="max-h-56 overflow-y-auto py-1">
              {options.map((opt) => {
                const selected = value === opt
                return (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => {
                      onChange(opt)
                      setOpen(false)
                    }}
                    className="w-full text-left px-3 py-2.5 text-sm transition-colors flex items-center justify-between gap-2 dropdown-item"
                    style={{
                      color: selected ? '#00F0FF' : 'var(--ink)',
                      background: selected ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    <span className="truncate">{opt}</span>
                    {selected && <Check size={14} strokeWidth={2.5} className="flex-shrink-0" />}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        /* Dropdown panel — theme-aware glass container */
        .dropdown-panel {
          background: rgba(14, 14, 24, 0.96);
          border: 1px solid rgba(35, 35, 58, 1);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          box-shadow:
            0 20px 60px rgba(0, 0, 0, 0.4),
            0 0 24px rgba(0, 240, 255, 0.08);
        }
        html.light .dropdown-panel {
          background: #FFFFFF;
          border-color: #D9D9C9;
          box-shadow:
            0 20px 60px rgba(0, 0, 0, 0.12),
            0 0 24px rgba(0, 240, 255, 0.08);
        }

        /* Dropdown item hover */
        .dropdown-item:hover {
          background: rgba(0, 240, 255, 0.06) !important;
        }
        html.light .dropdown-item:hover {
          background: rgba(0, 138, 153, 0.08) !important;
        }

        /* Scrollbar inside the panel — themed thin scroll */
        .dropdown-panel ::-webkit-scrollbar {
          width: 6px;
        }
        .dropdown-panel ::-webkit-scrollbar-track {
          background: transparent;
        }
        .dropdown-panel ::-webkit-scrollbar-thumb {
          background: rgba(0, 240, 255, 0.2);
          border-radius: 3px;
        }
        .dropdown-panel ::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 240, 255, 0.4);
        }
      `}</style>
    </div>
  )
}
