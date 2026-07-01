import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Clock, Check, Phone, ArrowRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

// Time slots: 10:00 AM to 7:00 PM, every 30 min (IST business hours)
const TIME_SLOTS = (() => {
  const slots = []
  for (let h = 10; h < 19; h++) {
    for (const m of [0, 30]) {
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

// Next 14 available days, skipping Sundays
const getAvailableDates = () => {
  const dates = []
  const today = new Date()
  let added = 0
  let dayOffset = 0
  while (added < 14) {
    const d = new Date(today)
    d.setDate(today.getDate() + dayOffset)
    if (d.getDay() !== 0) {
      dates.push(d)
      added++
    }
    dayOffset++
  }
  return dates
}

const formatDateLong = (d) =>
  d?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

/**
 * ScheduleCallModal
 * A reusable "schedule a call" popup used by the "Talk to Us" buttons on the
 * Investor Zone pages (SAP, Smart Class, AI Agent, ERP Software).
 *
 * Props:
 *   open      - boolean, whether the modal is visible
 *   onClose   - () => void, called to close the modal
 *   topic     - string, the subject of the call (e.g. "SAP")
 *   theme     - { from, to, accent }, themes the accent colors per topic
 */
export default function ScheduleCallModal({ open, onClose, topic = '', theme = {} }) {
  const { user } = useAuth()
  const toast = useToast()
  const availableDates = getAvailableDates()

  const accent = theme.accent || theme.from || '#00F0FF'
  const grad = `linear-gradient(135deg, ${theme.from || '#00F0FF'}, ${theme.to || '#0099BB'})`

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: '',
    email: user?.email || '',
    date: null,
    time: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [scheduled, setScheduled] = useState(false)

  // Lock body scroll while open + reset state when reopened.
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      setScheduled(false)
      setErrors({})
      setForm((prev) => ({
        ...prev,
        name: user?.name || prev.name,
        email: user?.email || prev.email,
        date: null,
        time: '',
      }))
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open, user])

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
        'Call scheduled!',
        `${form.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at ${slot?.label}`,
        { duration: 3500 }
      )
    }, 1000)
  }

  if (!open) return null

  const slot = TIME_SLOTS.find((s) => s.value === form.time)

  return createPortal(
    <AnimatePresence>
      <motion.div
        key="schedule-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        style={{ background: 'rgba(4, 4, 10, 0.8)', backdropFilter: 'blur(6px)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl"
          style={{
            background: 'var(--bg-card)',
            border: `1px solid ${accent}40`,
            boxShadow: `0 24px 80px rgba(0,0,0,0.5), 0 0 60px ${accent}20`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top accent strip */}
          <div className="h-1 rounded-t-2xl" style={{ background: grad }} />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center bg-bg-base/60 border border-bg-border text-ink-muted hover:text-ink hover:border-ink-dim transition-colors z-10"
            aria-label="Close"
          >
            <X size={16} />
          </button>

          <div className="p-6 md:p-8">
            {scheduled ? (
              /* SUCCESS STATE */
              <div className="text-center py-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: grad }}
                >
                  <Check size={30} color="#07070C" strokeWidth={3} />
                </div>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  Call scheduled! 📞
                </h2>
                <p className="text-ink-muted leading-relaxed max-w-md mx-auto">
                  We'll call <span className="text-ink font-semibold">{form.phone}</span> on{' '}
                  <span style={{ color: accent }} className="font-semibold">
                    {formatDateLong(form.date)}
                  </span>{' '}
                  at{' '}
                  <span style={{ color: accent }} className="font-semibold">
                    {slot?.label}
                  </span>{' '}
                  to discuss <span className="text-ink font-semibold">{topic}</span>.
                </p>
                <button
                  onClick={onClose}
                  className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-semibold text-sm"
                  style={{ background: grad, color: '#07070C' }}
                >
                  Done
                </button>
              </div>
            ) : (
              /* SCHEDULING FORM */
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest mb-3"
                    style={{ background: `${accent}1A`, border: `1px solid ${accent}40`, color: accent }}
                  >
                    <Phone size={11} /> Schedule a Call
                  </div>
                  <h2 className="font-display font-bold text-2xl text-ink">
                    Talk to us about {topic}
                  </h2>
                  <p className="text-sm text-ink-muted mt-1">
                    Pick a date and time that works for you. Our team will call you during business hours.
                  </p>
                </div>

                {/* Name + Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-1.5 block">
                      Full Name <span style={{ color: accent }}>*</span>
                    </label>
                    <input
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-bg-base/60 border border-bg-border text-ink text-sm outline-none focus:border-cyan-neon transition-colors"
                    />
                    {errors.name && (
                      <span className="text-[11px] text-red-400 font-mono mt-1 inline-block">{errors.name}</span>
                    )}
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-1.5 block">
                      Phone Number <span style={{ color: accent }}>*</span>
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-bg-base/60 border border-bg-border text-ink text-sm outline-none focus:border-cyan-neon transition-colors"
                    />
                    {errors.phone && (
                      <span className="text-[11px] text-red-400 font-mono mt-1 inline-block">{errors.phone}</span>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-1.5 block">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-bg-base/60 border border-bg-border text-ink text-sm outline-none focus:border-cyan-neon transition-colors"
                  />
                </div>

                {/* Date picker */}
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1.5">
                    <Calendar size={11} /> Pick a Date <span style={{ color: accent }}>*</span>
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
                          className="flex-shrink-0 px-4 py-3 rounded-xl border transition-all duration-200 min-w-[72px]"
                          style={{
                            background: isSelected ? `${accent}26` : 'rgba(19, 19, 31, 0.6)',
                            borderColor: isSelected ? accent : 'rgba(35, 35, 58, 1)',
                            boxShadow: isSelected ? `0 0 16px ${accent}40` : 'none',
                          }}
                        >
                          <div
                            className="text-[10px] font-mono uppercase tracking-widest mb-1"
                            style={{ color: isSelected ? accent : isToday ? '#FFD60A' : '#5E5E7A' }}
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
                    <Clock size={11} /> Pick a Time Slot <span style={{ color: accent }}>*</span>
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                    {TIME_SLOTS.map((s) => {
                      const isSelected = form.time === s.value
                      return (
                        <button
                          key={s.value}
                          type="button"
                          onClick={() => update('time', s.value)}
                          className="text-center text-xs font-display font-semibold px-2 py-2.5 rounded-lg border transition-all duration-200"
                          style={{
                            background: isSelected ? 'rgba(255, 214, 10, 0.15)' : 'rgba(19, 19, 31, 0.6)',
                            borderColor: isSelected ? '#FFD60A' : 'rgba(35, 35, 58, 1)',
                            color: isSelected ? '#FFD60A' : '#9A9AB5',
                            boxShadow: isSelected ? '0 0 12px rgba(255, 214, 10, 0.3)' : 'none',
                          }}
                        >
                          {s.label}
                        </button>
                      )
                    })}
                  </div>
                  {errors.time && (
                    <span className="text-[11px] text-red-400 font-mono mt-1 inline-block">{errors.time}</span>
                  )}
                  <div className="text-[10px] text-ink-dim mt-2 flex items-center gap-1.5">
                    <Clock size={10} /> All times are in IST · Business hours 10 AM – 7 PM
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 block">
                    Anything else we should know? (Optional)
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => update('notes', e.target.value)}
                    placeholder={`e.g. We're evaluating ${topic} for a team of 50...`}
                    rows={2}
                    className="w-full resize-none px-3.5 py-2.5 rounded-lg bg-bg-base/60 border border-bg-border text-ink text-sm outline-none focus:border-cyan-neon transition-colors"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-bold transition-all duration-300 disabled:opacity-70"
                  style={{ background: grad, color: '#07070C' }}
                >
                  {submitting ? (
                    'Scheduling...'
                  ) : (
                    <>
                      Confirm Call
                      <ArrowRight size={16} strokeWidth={2.5} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}
