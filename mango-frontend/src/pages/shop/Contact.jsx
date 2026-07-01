import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin, Mail, Phone, Clock, Send, Calendar, MessageSquare,
  PhoneCall, ArrowRight, CheckCircle, Sparkles, Building2,
  Twitter, Linkedin, Github, Instagram, Globe, Navigation
} from 'lucide-react'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/layout/Footer'
import GlowOrb from '../../components/effects/GlowOrb'
import Badge from '../../components/ui/Badge'
import AuthInput from '../../components/ui/AuthInput'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const SUBJECT_OPTIONS = [
  'Sales Enquiry',
  'Technical Support',
  'Partnership',
  'Bug Report',
  'Feature Request',
  'Become a Seller',
  'General Question',
  'Other',
]

const CALLBACK_TOPICS = [
  { id: 'sales', label: 'Sales Enquiry', color: '#FFD60A' },
  { id: 'support', label: 'Technical Support', color: '#00F0FF' },
  { id: 'partnership', label: 'Partnership', color: '#B026FF' },
  { id: 'other', label: 'Other', color: '#9A9AB5' },
]

// Generate time slots: 10:00 AM to 7:00 PM, every 30 min
const TIME_SLOTS = (() => {
  const slots = []
  for (let h = 10; h < 19; h++) {
    for (let m of [0, 30]) {
      const hour12 = h > 12 ? h - 12 : h
      const period = h >= 12 ? 'PM' : 'AM'
      const minStr = m === 0 ? '00' : '30'
      slots.push({
        value: `${String(h).padStart(2, '0')}:${minStr}`,
        label: `${hour12}:${minStr} ${period}`,
      })
    }
  }
  return slots
})()

// Get next 14 days, skip Sundays
const getAvailableDates = () => {
  const dates = []
  const today = new Date()
  let added = 0
  let dayOffset = 0
  while (added < 14) {
    const d = new Date(today)
    d.setDate(today.getDate() + dayOffset)
    if (d.getDay() !== 0) { // skip Sunday
      dates.push(d)
      added++
    }
    dayOffset++
  }
  return dates
}

export default function Contact() {
  const [activeTab, setActiveTab] = useState('message')

  return (
    <div className="min-h-screen bg-bg-base relative overflow-hidden">
      <div className="fixed inset-0 grid-bg opacity-25 pointer-events-none" />
      <div className="fixed inset-0 scanline opacity-25 pointer-events-none" />
      <GlowOrb color="cyan" size={500} style={{ top: '5%', left: '-100px' }} />
      <GlowOrb color="mango" size={400} style={{ top: '50%', right: '-100px', animationDelay: '2s' }} />
      <GlowOrb color="purple" size={400} style={{ bottom: '5%', left: '40%', animationDelay: '4s' }} />

      <div className="relative z-10">
        <Navbar />

        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge variant="cyan" icon={Sparkles}>We're Here to Help</Badge>
            <h1 className="font-display font-bold text-4xl md:text-6xl leading-[1.05] tracking-tight mt-5">
              Let's{' '}
              <span className="text-gradient-mango">connect</span>
            </h1>
            <p className="text-ink-muted text-lg mt-5 max-w-2xl mx-auto">
              Have a question, need support, or want to partner with us? Reach out and our team will get back to you within 24 hours.
            </p>
          </motion.div>
        </section>

        {/* Main content */}
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-6">
            {/* LEFT — Contact info card */}
            <ContactInfoPanel />

            {/* RIGHT — Tabbed forms */}
            <FormPanel activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </section>

        {/* Quick stats / promise */}
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <PromiseCard
              icon={Clock}
              title="Response in 24h"
              desc="We reply to every message within one business day, often much sooner."
              color="#00F0FF"
            />
            <PromiseCard
              icon={PhoneCall}
              title="Real humans only"
              desc="No bots, no scripts. Talk to actual MangoBite team members who care."
              color="#FFD60A"
            />
            <PromiseCard
              icon={CheckCircle}
              title="Always free"
              desc="Pre-sales, post-sales, custom requests — support never costs extra."
              color="#B026FF"
            />
          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   LEFT PANEL — Contact info
   ═══════════════════════════════════════════════════════════════════════ */

function ContactInfoPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="space-y-4"
    >
      {/* Address card */}
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background: 'rgba(14, 14, 24, 0.85)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(35, 35, 58, 1)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
        }}
      >
        <div
          className="h-1"
          style={{ background: 'linear-gradient(90deg, #00F0FF, #FFD60A, #B026FF)' }}
        />

        {/* Real interactive map — OpenStreetMap */}
        <div
          className="relative h-56 overflow-hidden group"
          style={{
            borderBottom: '1px solid rgba(35, 35, 58, 1)',
          }}
        >
          <iframe
            title="MangoBite Office Location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=80.2407,12.9682,80.2487,12.9742&layer=mapnik&marker=12.971223984615238,80.24471075802082"
            className="absolute inset-0 w-full h-full"
            style={{
              border: 0,
              filter: 'invert(0.92) hue-rotate(180deg) saturate(0.85) brightness(0.95) contrast(0.95)',
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Cyberpunk overlay tint */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-30"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.15), rgba(176, 38, 255, 0.15))',
            }}
          />

          {/* Top scanline gradient */}
          <div
            className="absolute top-0 left-0 right-0 h-12 pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, rgba(14, 14, 24, 0.6), transparent)',
            }}
          />

          {/* Address pill overlay */}
          <div
            className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-lg pointer-events-none"
            style={{
              background: 'rgba(7, 7, 12, 0.85)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 214, 10, 0.4)',
              boxShadow: '0 0 12px rgba(255, 214, 10, 0.2)',
            }}
          >
            <MapPin size={11} className="text-mango" strokeWidth={2.5} />
            <span className="text-[10px] font-mono uppercase tracking-widest text-ink font-bold">
              RMZ Millenia · Perungudi
            </span>
          </div>

          {/* Get Directions CTA */}
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=12.971223984615238,80.24471075802082"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[10px] font-mono uppercase tracking-widest font-bold transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
              color: '#07070C',
              boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 214, 10, 0.6), 0 4px 16px rgba(0,0,0,0.4)'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.4)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <Navigation size={11} strokeWidth={2.5} />
            Directions
          </a>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'rgba(255, 214, 10, 0.1)',
                border: '1px solid rgba(255, 214, 10, 0.3)',
              }}
            >
              <Building2 size={16} className="text-mango" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mb-1">
                Head Office
              </div>
              <div className="font-display font-bold text-ink text-sm leading-snug">
                RMZ Millenia Business Park II
              </div>
              <div className="text-xs text-ink-muted mt-1 leading-relaxed">
                10th Floor, Perungudi<br />
                Chennai 600096<br />
                Tamil Nadu, India
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'rgba(0, 240, 255, 0.1)',
                border: '1px solid rgba(0, 240, 255, 0.3)',
              }}
            >
              <Mail size={16} className="text-cyan-neon" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mb-1">
                Email
              </div>
              <a
                href="mailto:hr@mangobite.com"
                className="font-display font-bold text-ink text-sm hover:text-cyan-neon transition-colors"
              >
                hr@mangobite.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'rgba(176, 38, 255, 0.1)',
                border: '1px solid rgba(176, 38, 255, 0.3)',
              }}
            >
              <Phone size={16} className="text-purple-neon" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mb-1">
                Phone
              </div>
              <a
                href="tel:+919876543210"
                className="font-display font-bold text-ink text-sm hover:text-purple-neon transition-colors"
              >
                +91 98765 43210
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-2 border-t border-bg-border">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'rgba(0, 230, 118, 0.1)',
                border: '1px solid rgba(0, 230, 118, 0.3)',
              }}
            >
              <Clock size={16} className="text-green-400" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mb-1">
                Business Hours
              </div>
              <div className="text-sm text-ink leading-relaxed">
                Mon – Sat: <span className="text-ink-muted">10:00 AM – 7:00 PM IST</span>
              </div>
              <div className="text-sm text-ink leading-relaxed">
                Sunday: <span className="text-ink-muted">Closed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Socials card */}
      <div
        className="rounded-2xl p-5"
        style={{
          background: 'rgba(14, 14, 24, 0.85)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(35, 35, 58, 1)',
        }}
      >
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mb-3">
          Follow MangoBite
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: Twitter, label: 'Twitter', color: '#00F0FF', href: '#' },
            { icon: Linkedin, label: 'LinkedIn', color: '#0077B5', href: '#' },
            { icon: Github, label: 'GitHub', color: '#F5F5FA', href: '#' },
            { icon: Instagram, label: 'Instagram', color: '#E1306C', href: '#' },
          ].map((s) => {
            const Icon = s.icon
            return (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="aspect-square rounded-xl flex items-center justify-center bg-bg-card border border-bg-border transition-all duration-200"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = s.color
                  e.currentTarget.style.boxShadow = `0 0 16px ${s.color}40`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = ''
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <Icon size={16} style={{ color: s.color }} strokeWidth={2} />
              </a>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   RIGHT PANEL — Tabbed form (Message / Callback)
   ═══════════════════════════════════════════════════════════════════════ */

function FormPanel({ activeTab, setActiveTab }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-3xl overflow-hidden"
      style={{
        background: 'rgba(14, 14, 24, 0.85)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(35, 35, 58, 1)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.3), 0 0 60px rgba(0, 240, 255, 0.08)',
      }}
    >
      <div
        className="h-1"
        style={{
          background:
            activeTab === 'message'
              ? 'linear-gradient(90deg, #00F0FF, #FFD60A)'
              : 'linear-gradient(90deg, #B026FF, #FFD60A)',
        }}
      />

      {/* Tab switcher */}
      <div className="flex border-b border-bg-border">
        <TabButton
          active={activeTab === 'message'}
          onClick={() => setActiveTab('message')}
          icon={MessageSquare}
          label="Send a Message"
          desc="Get a reply in 24h"
          accentColor="#00F0FF"
        />
        <TabButton
          active={activeTab === 'callback'}
          onClick={() => setActiveTab('callback')}
          icon={PhoneCall}
          label="Request Callback"
          desc="Pick date & time"
          accentColor="#B026FF"
        />
      </div>

      <div className="p-8">
        <AnimatePresence mode="wait">
          {activeTab === 'message' ? (
            <motion.div
              key="message"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <MessageForm />
            </motion.div>
          ) : (
            <motion.div
              key="callback"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <CallbackForm />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function TabButton({ active, onClick, icon: Icon, label, desc, accentColor }) {
  return (
    <button
      onClick={onClick}
      className="flex-1 px-6 py-5 text-left transition-all duration-200 relative"
      style={{
        background: active ? 'rgba(19, 19, 31, 0.6)' : 'transparent',
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 flex-shrink-0"
          style={{
            background: active ? `${accentColor}20` : 'rgba(19, 19, 31, 0.6)',
            border: `1px solid ${active ? accentColor : 'rgba(35, 35, 58, 1)'}`,
            boxShadow: active ? `0 0 16px ${accentColor}40` : 'none',
          }}
        >
          <Icon size={16} style={{ color: active ? accentColor : '#9A9AB5' }} strokeWidth={2} />
        </div>
        <div className="min-w-0 flex-1">
          <div
            className="font-display font-bold text-sm transition-colors"
            style={{ color: active ? accentColor : '#F5F5FA' }}
          >
            {label}
          </div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-0.5">
            {desc}
          </div>
        </div>
      </div>
      {active && (
        <motion.div
          layoutId="contact-tab-underline"
          className="absolute bottom-0 left-0 right-0 h-0.5"
          style={{
            background: accentColor,
            boxShadow: `0 0 8px ${accentColor}`,
          }}
        />
      )}
    </button>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   MESSAGE FORM
   ═══════════════════════════════════════════════════════════════════════ */

function MessageForm() {
  const { user, isAuthed } = useAuth()
  const toast = useToast()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const update = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }))
    setErrors((prev) => ({ ...prev, [k]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Enter a valid email'
    if (!form.subject) newErrors.subject = 'Please select a subject'
    if (!form.message.trim()) newErrors.message = 'Message is required'
    else if (form.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    // Simulate API call — backend wires up here later
    setTimeout(() => {
      setSubmitting(false)
      setSent(true)
      toast.success('Message sent!', 'We\'ll get back to you within 24h', { duration: 3000 })
    }, 1200)
  }

  if (sent) {
    return <SuccessState
      title="Message sent! 🎉"
      message={`Thanks ${form.name.split(' ')[0]}! Our team will reply to ${form.email} within 24 hours.`}
      onReset={() => {
        setSent(false)
        setForm({ name: user?.name || '', email: user?.email || '', subject: '', message: '' })
      }}
      resetLabel="Send another message"
    />
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h2 className="font-display font-bold text-2xl text-ink">Drop us a message</h2>
        <p className="text-sm text-ink-muted mt-1">
          Fill in the details and our team will reply to your inbox within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <AuthInput
          label="Full Name"
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          placeholder="Your name"
          autoComplete="name"
          required
          error={errors.name}
        />
        <AuthInput
          label="Email"
          type="email"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
          error={errors.email}
        />
      </div>

      <div>
        <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1">
          Subject <span className="text-mango">*</span>
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {SUBJECT_OPTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => update('subject', s)}
              className="text-left text-xs font-display font-semibold px-3 py-2.5 rounded-lg border transition-all duration-200"
              style={{
                background: form.subject === s ? 'rgba(0, 240, 255, 0.1)' : 'rgba(19, 19, 31, 0.6)',
                borderColor: form.subject === s ? '#00F0FF' : 'rgba(35, 35, 58, 1)',
                color: form.subject === s ? '#00F0FF' : '#9A9AB5',
              }}
            >
              {s}
            </button>
          ))}
        </div>
        {errors.subject && (
          <span className="text-[11px] text-red-400 font-mono mt-1.5 inline-block">{errors.subject}</span>
        )}
      </div>

      <div>
        <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1">
          Message <span className="text-mango">*</span>
        </label>
        <textarea
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="Tell us how we can help..."
          rows={6}
          className="w-full resize-none"
          style={{
            background: 'rgba(19, 19, 31, 0.6)',
            border: `1px solid ${errors.message ? '#FF3D71' : 'rgba(35, 35, 58, 1)'}`,
            borderRadius: '10px',
            padding: '12px 14px',
            color: '#F5F5FA',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            lineHeight: '1.5',
            outline: 'none',
          }}
        />
        <div className="flex items-center justify-between mt-1.5">
          {errors.message ? (
            <span className="text-[11px] text-red-400 font-mono">{errors.message}</span>
          ) : (
            <span className="text-[11px] text-ink-dim">
              We typically reply within 24 hours
            </span>
          )}
          <span className="text-[10px] font-mono text-ink-dim">
            {form.message.length} / 1000
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold transition-all duration-300 disabled:opacity-70"
        style={{
          background: 'linear-gradient(135deg, #00F0FF, #0099FF)',
          color: '#07070C',
        }}
        onMouseEnter={(e) => {
          if (!submitting) e.currentTarget.style.boxShadow = '0 0 24px rgba(0, 240, 255, 0.5)'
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
            <Send size={16} strokeWidth={2.5} />
            Send Message
          </>
        )}
      </button>
    </form>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   CALLBACK FORM
   ═══════════════════════════════════════════════════════════════════════ */

function CallbackForm() {
  const { user } = useAuth()
  const toast = useToast()
  const availableDates = getAvailableDates()
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: '',
    email: user?.email || '',
    date: null, // Date object
    time: '',
    topic: 'sales',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [scheduled, setScheduled] = useState(false)

  const update = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }))
    setErrors((prev) => ({ ...prev, [k]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.phone.trim()) newErrors.phone = 'Phone is required'
    else if (!/^[\d+\-\s()]{10,}$/.test(form.phone)) newErrors.phone = 'Enter a valid phone'
    if (!form.date) newErrors.date = 'Please pick a date'
    if (!form.time) newErrors.time = 'Please pick a time'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setScheduled(true)
      const slot = TIME_SLOTS.find((s) => s.value === form.time)
      toast.success(
        'Callback scheduled!',
        `${formatDateShort(form.date)} at ${slot?.label}`,
        { duration: 3500 }
      )
    }, 1200)
  }

  if (scheduled) {
    const slot = TIME_SLOTS.find((s) => s.value === form.time)
    const topic = CALLBACK_TOPICS.find((t) => t.id === form.topic)
    return (
      <SuccessState
        title="Callback scheduled! 📞"
        message={
          <>
            We'll call <span className="text-ink font-semibold">{form.phone}</span> on{' '}
            <span className="text-mango font-semibold">{formatDateLong(form.date)}</span> at{' '}
            <span className="text-mango font-semibold">{slot?.label}</span> to discuss{' '}
            <span className="text-cyan-neon">{topic?.label}</span>.
          </>
        }
        onReset={() => {
          setScheduled(false)
          setForm({
            name: user?.name || '', phone: '', email: user?.email || '',
            date: null, time: '', topic: 'sales', notes: '',
          })
        }}
        resetLabel="Schedule another callback"
      />
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h2 className="font-display font-bold text-2xl text-ink">Request a callback</h2>
        <p className="text-sm text-ink-muted mt-1">
          Pick a date and time that works for you. Our team will call you back during business hours.
        </p>
      </div>

      {/* Contact basics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AuthInput
          label="Full Name"
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          placeholder="Your name"
          autoComplete="name"
          required
          error={errors.name}
        />
        <AuthInput
          label="Phone Number"
          type="tel"
          value={form.phone}
          onChange={(e) => update('phone', e.target.value)}
          placeholder="+91 98765 43210"
          autoComplete="tel"
          required
          error={errors.phone}
        />
      </div>

      <AuthInput
        label="Email (Optional)"
        type="email"
        value={form.email}
        onChange={(e) => update('email', e.target.value)}
        placeholder="you@example.com"
        autoComplete="email"
        hint="We'll send a calendar invite to this address"
      />

      {/* Topic selector */}
      <div>
        <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1">
          What's this about? <span className="text-mango">*</span>
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {CALLBACK_TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => update('topic', t.id)}
              className="text-center text-xs font-display font-semibold px-3 py-2.5 rounded-lg border transition-all duration-200"
              style={{
                background: form.topic === t.id ? `${t.color}15` : 'rgba(19, 19, 31, 0.6)',
                borderColor: form.topic === t.id ? t.color : 'rgba(35, 35, 58, 1)',
                color: form.topic === t.id ? t.color : '#9A9AB5',
                boxShadow: form.topic === t.id ? `0 0 12px ${t.color}30` : 'none',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Date picker */}
      <div>
        <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1.5">
          <Calendar size={11} />
          Pick a Date <span className="text-mango">*</span>
        </label>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1" style={{ scrollbarWidth: 'thin' }}>
          {availableDates.map((d) => {
            const isSelected = form.date && d.toDateString() === form.date.toDateString()
            const isToday = d.toDateString() === new Date().toDateString()
            return (
              <button
                key={d.toISOString()}
                type="button"
                onClick={() => update('date', d)}
                className="flex-shrink-0 px-4 py-3 rounded-xl border transition-all duration-200 min-w-[78px]"
                style={{
                  background: isSelected ? 'rgba(176, 38, 255, 0.15)' : 'rgba(19, 19, 31, 0.6)',
                  borderColor: isSelected ? '#B026FF' : 'rgba(35, 35, 58, 1)',
                  boxShadow: isSelected ? '0 0 16px rgba(176, 38, 255, 0.4)' : 'none',
                }}
              >
                <div
                  className="text-[10px] font-mono uppercase tracking-widest mb-1"
                  style={{ color: isSelected ? '#B026FF' : isToday ? '#FFD60A' : '#5E5E7A' }}
                >
                  {isToday ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div
                  className="font-display font-bold text-xl"
                  style={{ color: isSelected ? '#F5F5FA' : '#9A9AB5' }}
                >
                  {d.getDate()}
                </div>
                <div className="text-[10px] text-ink-dim mt-0.5">
                  {d.toLocaleDateString('en-US', { month: 'short' })}
                </div>
              </button>
            )
          })}
        </div>
        {errors.date && (
          <span className="text-[11px] text-red-400 font-mono mt-1 inline-block">{errors.date}</span>
        )}
      </div>

      {/* Time picker */}
      <div>
        <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1.5">
          <Clock size={11} />
          Pick a Time Slot <span className="text-mango">*</span>
        </label>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {TIME_SLOTS.map((slot) => {
            const isSelected = form.time === slot.value
            return (
              <button
                key={slot.value}
                type="button"
                onClick={() => update('time', slot.value)}
                className="text-center text-xs font-display font-semibold px-2 py-2.5 rounded-lg border transition-all duration-200"
                style={{
                  background: isSelected ? 'rgba(255, 214, 10, 0.15)' : 'rgba(19, 19, 31, 0.6)',
                  borderColor: isSelected ? '#FFD60A' : 'rgba(35, 35, 58, 1)',
                  color: isSelected ? '#FFD60A' : '#9A9AB5',
                  boxShadow: isSelected ? '0 0 12px rgba(255, 214, 10, 0.3)' : 'none',
                }}
              >
                {slot.label}
              </button>
            )
          })}
        </div>
        {errors.time && (
          <span className="text-[11px] text-red-400 font-mono mt-1 inline-block">{errors.time}</span>
        )}
        <div className="text-[10px] text-ink-dim mt-2 flex items-center gap-1.5">
          <Clock size={10} />
          All times are in IST · Business hours 10 AM – 7 PM
        </div>
      </div>

      {/* Optional notes */}
      <div>
        <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 block">
          Anything else we should know? (Optional)
        </label>
        <textarea
          value={form.notes}
          onChange={(e) => update('notes', e.target.value)}
          placeholder="e.g. I'm interested in the seller plan and want to discuss commissions..."
          rows={3}
          className="w-full resize-none"
          style={{
            background: 'rgba(19, 19, 31, 0.6)',
            border: '1px solid rgba(35, 35, 58, 1)',
            borderRadius: '10px',
            padding: '12px 14px',
            color: '#F5F5FA',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            lineHeight: '1.5',
            outline: 'none',
          }}
        />
      </div>

      {/* Submit */}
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
            Scheduling...
          </>
        ) : (
          <>
            <PhoneCall size={16} strokeWidth={2.5} />
            Schedule Callback
          </>
        )}
      </button>
    </form>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   SUCCESS STATE (shared)
   ═══════════════════════════════════════════════════════════════════════ */

function SuccessState({ title, message, onReset, resetLabel }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="py-8 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 12, delay: 0.1 }}
        className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6"
        style={{
          background: 'linear-gradient(135deg, #00E676, #00C853)',
          boxShadow: '0 0 40px rgba(0, 230, 118, 0.5)',
        }}
      >
        <CheckCircle size={36} className="text-white" strokeWidth={2.5} />
      </motion.div>
      <h3 className="font-display font-bold text-3xl text-gradient-mango">{title}</h3>
      <p className="text-ink-muted mt-3 max-w-md mx-auto">{message}</p>
      <button
        onClick={onReset}
        className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-display font-semibold text-sm border border-bg-border text-ink-muted hover:text-ink hover:border-ink-dim transition-all duration-200"
      >
        {resetLabel}
        <ArrowRight size={14} strokeWidth={2.5} />
      </button>
    </motion.div>
  )
}

function PromiseCard({ icon: Icon, title, desc, color }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="relative rounded-2xl p-6 overflow-hidden"
      style={{
        background: 'rgba(19, 19, 31, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(35, 35, 58, 1)',
      }}
    >
      <div
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-15"
        style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
      />
      <div
        className="relative w-11 h-11 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${color}15`, border: `1px solid ${color}40` }}
      >
        <Icon size={18} style={{ color }} strokeWidth={2} />
      </div>
      <h3 className="font-display font-bold text-ink text-lg relative">{title}</h3>
      <p className="text-sm text-ink-muted mt-1.5 relative leading-relaxed">{desc}</p>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════════════════════════ */

function formatDateShort(d) {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatDateLong(d) {
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}
