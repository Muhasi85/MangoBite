import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ChevronRight, Home as HomeIcon, ArrowLeft, ArrowRight,
  Mail, Phone, MapPin, BadgeCheck, Sparkles,
  Boxes, Users, Calculator, Cloud, ShieldCheck, Smartphone,
  Code2, Zap, Compass,
  GraduationCap, Factory, Truck, Briefcase,
  Database, BarChart3, FileText,
  Megaphone, Palette, FileCode, TrendingUp, ShoppingBag, Brain,
  Check, Star,
} from 'lucide-react'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/layout/Footer'
import ProductCard from '../../components/product/ProductCard'
import ScheduleCallModal from '../../components/ui/ScheduleCallModal'
import { agencyContent } from '../../data/agencyContent'
import { agencyDetail } from '../../data/agencyDetail'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

// Map icon-name strings (from data) to actual Lucide components
const iconMap = {
  Boxes, Users, Calculator, Cloud, ShieldCheck, Smartphone,
  Code2, Zap, Compass, Database, BarChart3, FileText,
  GraduationCap, Factory, Truck, Briefcase, BadgeCheck,
  Megaphone, Palette, FileCode, TrendingUp, ShoppingBag, Brain,
}

// Industry/products icons cycled through if data doesn't specify
const industryIcons = [GraduationCap, Factory, Truck, Briefcase, Database, BarChart3, FileText, Boxes]

// ─── "Choose Your Category" pricing tiers ───────────────────────────────────
// Same 3 tiers and prices across all Investor Zone topics (SAP, Smart Class,
// AI Agent, ERP Software). The label text adapts per topic at render time.
const categorySlots = [
  {
    id: 'starter',
    name: 'Starter',
    price: 10000,
    tagline: 'Everything you need to explore and evaluate.',
    popular: false,
    features: [
      'Full service brochure (PDF)',
      'Module & feature overview',
      'Indicative cost estimate',
      'Email support',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 50000,
    tagline: 'A guided plan with expert consultation.',
    popular: true,
    features: [
      'Everything in Starter',
      '60-min 1-on-1 consultation',
      'Custom module selection',
      'Implementation roadmap',
      'Priority support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 100000,
    tagline: 'End-to-end planning for large rollouts.',
    popular: false,
    features: [
      'Everything in Professional',
      'Dedicated account manager',
      'Migration & integration plan',
      'Team onboarding session',
      'Quarterly review',
    ],
  },
]

export default function AgencyPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const toast = useToast()

  // "Talk to Us" → opens the schedule-a-call modal.
  const [scheduleOpen, setScheduleOpen] = useState(false)

  const data = agencyContent[slug]

  // Fallback page for any slug not in agencyContent
  if (!data) {
    const fallbackTitle = slug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'Agency'
    return (
      <div className="min-h-screen bg-bg-base">
        <Navbar />
        <main className="max-w-4xl mx-auto px-6 py-32 text-center">
          <h1 className="font-display font-bold text-5xl text-gradient-mango mb-4">{fallbackTitle}</h1>
          <p className="text-ink-muted">This agency page is being prepared. Check back soon.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg font-display font-semibold text-sm bg-bg-card border border-bg-border hover:border-cyan-neon transition-colors"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const { theme } = data

  // Handler: add the selected service to cart + go to checkout for Razorpay payment
  const handleCtaClick = (ctaProduct) => {
    addItem(
      {
        ...ctaProduct,
        theme: { from: theme.from, to: theme.to },
      },
      1
    )
    toast.success(
      `${ctaProduct.title.split('—')[1]?.trim() || 'Added'}`,
      'Proceeding to secure payment',
      { duration: 2000 }
    )
    navigate('/checkout')
  }

  // Add a "Choose Your Category" tier to the cart and head to checkout.
  const handleSlotClick = (slot) => {
    addItem(
      {
        id: `${slug}-${slot.id}`,
        title: `${data.name} — ${slot.name} Plan`,
        seller: 'MangoBite Investor Zone',
        price: slot.price,
        originalPrice: null,
        tags: [slot.name, data.name],
        theme: { from: theme.from, to: theme.to },
      },
      1
    )
    toast.success(
      `${slot.name} Plan added`,
      'Proceeding to secure payment',
      { duration: 2000 }
    )
    navigate('/checkout')
  }

  return (
    <div className="min-h-screen bg-bg-base">
      <Navbar />

      {/* Breadcrumb — parent comes from data.parent if present (e.g. Investor Zone),
          otherwise defaults to Digital Marketing for agencies. */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <nav className="flex items-center gap-2 text-xs font-mono text-ink-muted uppercase tracking-widest">
          <Link to="/" className="hover:text-cyan-neon transition-colors flex items-center gap-1">
            <HomeIcon size={12} /> Home
          </Link>
          <ChevronRight size={12} className="text-ink-dim" />
          <Link
            to={`/category/${data.parent?.slug || 'digital-marketing'}`}
            className="hover:text-cyan-neon transition-colors"
          >
            {data.parent?.label || 'Digital Marketing'}
          </Link>
          <ChevronRight size={12} className="text-ink-dim" />
          <span style={{ color: theme.accent }}>{data.name}</span>
        </nav>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* HERO SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden mb-20 p-8 md:p-16"
          style={{
            background: `
              radial-gradient(ellipse at top right, ${theme.from}35, transparent 55%),
              radial-gradient(ellipse at bottom left, ${theme.to}30, transparent 55%),
              var(--bg-card)
            `,
            border: `2px solid ${theme.from}50`,
            boxShadow: `0 12px 40px ${theme.from}25, 0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.5)`,
          }}
        >
          {/* Subtle grid texture overlay for techy depth (lighter opacity now) */}
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(${theme.accent} 1px, transparent 1px),
                linear-gradient(90deg, ${theme.accent} 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left: Logo + intro */}
            <div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
                style={{
                  background: 'var(--bg-card)',
                  border: `1px solid ${theme.from}60`,
                  backdropFilter: 'blur(8px)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: theme.accent }}
                />
                <span
                  className="text-[10px] font-mono uppercase tracking-widest text-ink-muted"
                >
                  {data.badge}
                </span>
              </div>

              <h1
                className="font-display font-bold text-4xl md:text-6xl leading-tight mb-4 text-ink"
              >
                {data.name}
              </h1>
              <p
                className="text-xl md:text-2xl font-display font-semibold mb-8"
                style={{ color: theme.accent }}
              >
                {data.tagline}
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleCtaClick(data.services_cta.knowMore)}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-bold text-base transition-all duration-200"
                  style={{
                    background: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
                    color: '#fff',
                    boxShadow: `0 4px 24px ${theme.glow}`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow = `0 8px 32px ${theme.glow}`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = `0 4px 24px ${theme.glow}`
                  }}
                >
                  Know More
                  <ArrowRight size={16} strokeWidth={2.5} className="transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  onClick={() => setScheduleOpen(true)}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-bold text-base border-2 transition-all duration-200"
                  style={{
                    background: 'var(--bg-card)',
                    borderColor: theme.accent,
                    color: theme.accent,
                    backdropFilter: 'blur(8px)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `linear-gradient(135deg, ${theme.from}30, ${theme.to}30)`
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--bg-card)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  Talk to Us
                  <ArrowRight size={16} strokeWidth={2.5} className="transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            {/* Right: Logo */}
            <div className="flex items-center justify-center">
              <div
                className="relative rounded-2xl p-8 md:p-12 w-full max-w-md aspect-square flex items-center justify-center"
                style={{
                  background: data.logoBg || '#FFFFFF',
                  border: `1px solid ${theme.from}50`,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.5), 0 8px 24px ${theme.from}25`,
                }}
              >
                {data.logo ? (
                  <img
                    src={data.logo}
                    alt={data.name}
                    className="max-w-full max-h-full object-contain"
                    style={{ filter: `drop-shadow(0 8px 32px ${theme.glow})` }}
                  />
                ) : (
                  // No logo file uploaded — render a clean gradient placeholder with the name
                  <div
                    className="w-full h-full rounded-xl flex items-center justify-center px-6 text-center"
                    style={{
                      background: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.3)`,
                    }}
                  >
                    <span
                      className="font-display font-bold text-3xl md:text-4xl text-white leading-tight tracking-tight"
                      style={{ textShadow: '0 2px 16px rgba(0,0,0,0.25)' }}
                    >
                      {data.name}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.section>

        {/* ─── PRODUCTS VARIANT ─── Renders a 4-card product grid in place of
            the content sections. Triggered when data.variant === 'products'.
            Currently used by MSV Technology. */}
        {data.variant === 'products' && data.products && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-24"
          >
            <div className="flex items-baseline justify-between flex-wrap gap-3 mb-8">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2">
                  // Services Offered
                </div>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-gradient-mango">
                  Explore {data.name} Services
                </h2>
              </div>
              <div className="text-sm text-ink-muted">
                Showing {data.products.length} of {data.products.length}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {data.products.map((p, idx) => (
                <ProductCard
                  key={p.id}
                  product={{ ...p, placeholder: !p.image }}
                  index={idx}
                />
              ))}
            </div>
          </motion.section>
        )}

        {/* ─── CONTENT VARIANT (default) ─── INTRO + SERVICES + WHY + INDUSTRIES + CONTACT.
            Hidden when variant === 'products' (e.g. MSV Technology). */}
        {data.variant !== 'products' && (
          <>

        {/* INTRO + STATS */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10 lg:gap-16 mb-24"
        >
          <div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-gradient-mango mb-4">
              {data.intro.heading}
            </h2>
            <p className="text-ink-muted text-lg leading-relaxed">
              {data.intro.body}
            </p>

            {/* Know More — links to the dedicated detail page (only for topics
                that have rich detail content in agencyDetail.js). */}
            {agencyDetail[slug] && (
              <div className="flex justify-end mt-8">
                <Link
                  to={`/agency/${slug}/about`}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-200"
                  style={{
                    background: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
                    color: '#07070C',
                    boxShadow: `0 8px 24px ${theme.from}40`,
                  }}
                >
                  Know More about {data.name}
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2.5}
                  />
                </Link>
              </div>
            )}
          </div>
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
            {data.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-bg-border bg-bg-card p-4 text-center lg:text-left"
                style={{
                  boxShadow: `inset 0 1px 0 ${theme.from}20`,
                }}
              >
                <div
                  className="font-display font-bold text-3xl md:text-4xl"
                  style={{ color: theme.accent }}
                >
                  {stat.value}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* SERVICES GRID */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-24"
        >
          <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-ink-muted mb-2">
                // Services Portfolio
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-ink">
                End-to-End Solutions
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.services.map((service, idx) => {
              const Icon = iconMap[service.icon] || Sparkles
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * idx }}
                  className="group rounded-2xl border border-bg-border bg-bg-card p-6 transition-all duration-300"
                  style={{ boxShadow: '0 0 0 0 rgba(0,0,0,0)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = theme.accent + '60'
                    e.currentTarget.style.boxShadow = `0 8px 32px ${theme.glow}`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = ''
                    e.currentTarget.style.boxShadow = '0 0 0 0 rgba(0,0,0,0)'
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: `linear-gradient(135deg, ${theme.from}20, ${theme.to}20)`,
                      border: `1px solid ${theme.from}40`,
                    }}
                  >
                    <Icon size={20} style={{ color: theme.accent }} strokeWidth={2.2} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-ink mb-2">{service.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{service.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* WHY US */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-24"
        >
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-widest text-ink-muted mb-2">
              // Differentiation
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-ink">
              {data.whyHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.why.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-bg-border bg-bg-card p-6"
              >
                <div
                  className="font-mono font-bold text-xs mb-3"
                  style={{ color: theme.accent }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h4 className="font-display font-bold text-base text-ink mb-2 flex items-center gap-2">
                  <BadgeCheck size={16} style={{ color: theme.accent }} />
                  {item.title}
                </h4>
                <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* INDUSTRIES / PRODUCTS */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-24"
        >
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-widest text-ink-muted mb-2">
              // Where they deliver
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-ink">
              {slug === 'vibesys' ? 'Products & Solutions' : 'Industries Served'}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {data.industries.map((ind, idx) => {
              const Icon = industryIcons[idx % industryIcons.length]
              return (
                <div
                  key={ind.name}
                  className="rounded-2xl border border-bg-border bg-bg-card p-5 text-center"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                    style={{
                      background: `linear-gradient(135deg, ${theme.from}15, ${theme.to}15)`,
                    }}
                  >
                    <Icon size={22} style={{ color: theme.accent }} strokeWidth={2.2} />
                  </div>
                  <div className="font-display font-bold text-base text-ink">{ind.name}</div>
                  <div className="text-xs text-ink-muted mt-1">{ind.detail}</div>
                </div>
              )
            })}
          </div>
        </motion.section>

        {/* CHOOSE YOUR CATEGORY — pricing tiers (Starter / Professional /
            Enterprise). Shown only for Investor Zone topics that have detail
            content (SAP, Smart Class, AI Agent, ERP Software). */}
        {agencyDetail[slug] && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mb-24"
          >
            <div className="text-center mb-10">
              <div className="text-xs font-mono uppercase tracking-widest text-ink-muted mb-2">
                // Pricing
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-ink">
                Choose Your Category
              </h2>
              <p className="text-ink-muted mt-3 max-w-xl mx-auto">
                Select the plan that fits how far you want to go with {data.name}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {categorySlots.map((slot) => (
                <div
                  key={slot.id}
                  className="relative rounded-2xl p-6 flex flex-col transition-all duration-200 hover:-translate-y-1"
                  style={{
                    background: slot.popular
                      ? `linear-gradient(160deg, ${theme.from}1A, var(--bg-card))`
                      : 'var(--bg-card)',
                    border: slot.popular
                      ? `2px solid ${theme.from}`
                      : '1px solid var(--bg-border)',
                    boxShadow: slot.popular
                      ? `0 12px 40px ${theme.from}25`
                      : 'none',
                  }}
                >
                  {slot.popular && (
                    <div
                      className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest"
                      style={{
                        background: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
                        color: '#07070C',
                      }}
                    >
                      <Star size={10} fill="#07070C" strokeWidth={0} />
                      Most Popular
                    </div>
                  )}

                  <div className="text-xs font-mono uppercase tracking-widest text-ink-muted">
                    {slot.name}
                  </div>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display font-bold text-4xl text-ink">
                      ₹{slot.price}
                    </span>
                  </div>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                    {slot.tagline}
                  </p>

                  <div className="h-px bg-bg-border my-5" />

                  <ul className="space-y-3 flex-1">
                    {slot.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-ink-muted">
                        <span
                          className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                          style={{ background: `${theme.from}20` }}
                        >
                          <Check size={12} style={{ color: theme.accent }} strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleSlotClick(slot)}
                    className="group/btn mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-200"
                    style={
                      slot.popular
                        ? {
                            background: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
                            color: '#07070C',
                            boxShadow: `0 8px 24px ${theme.from}40`,
                          }
                        : {
                            background: 'transparent',
                            color: theme.accent,
                            border: `1px solid ${theme.from}50`,
                          }
                    }
                  >
                    Get {slot.name}
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover/btn:translate-x-1"
                      strokeWidth={2.5}
                    />
                  </button>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* CONTACT + FINAL CTA */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative rounded-3xl overflow-hidden p-8 md:p-12 mb-16"
          style={{
            background: `
              radial-gradient(ellipse at top right, ${theme.from}35, transparent 55%),
              radial-gradient(ellipse at bottom left, ${theme.to}30, transparent 55%),
              var(--bg-card)
            `,
            border: `2px solid ${theme.from}50`,
            boxShadow: `0 12px 40px ${theme.from}25, 0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.5)`,
          }}
        >
          {/* Subtle grid texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(${theme.accent} 1px, transparent 1px),
                linear-gradient(90deg, ${theme.accent} 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2
                className="font-display font-bold text-3xl md:text-4xl mb-3 text-ink"
              >
                Ready to work with {data.name}?
              </h2>
              <p className="text-lg mb-6 text-ink-muted">
                Get the full service brochure or book a consultation directly.
                Payments are securely processed through Razorpay.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleCtaClick(data.services_cta.knowMore)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-bold text-base transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
                    color: '#fff',
                    boxShadow: `0 4px 24px ${theme.glow}`,
                  }}
                >
                  Know More — ₹{data.services_cta.knowMore.price}
                  <ArrowRight size={16} strokeWidth={2.5} />
                </button>
                <button
                  onClick={() => setScheduleOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-bold text-base border-2 transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: 'var(--bg-card)',
                    borderColor: theme.accent,
                    color: theme.accent,
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  Talk to Us
                  <ArrowRight size={16} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${data.contact.email}`}
                className="flex items-center gap-3 p-4 rounded-xl border transition-colors group"
                style={{
                  background: 'var(--bg-card)',
                  borderColor: 'var(--bg-border)',
                  backdropFilter: 'blur(8px)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = theme.accent
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = ''
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: `${theme.accent}20`, border: `1px solid ${theme.accent}50` }}
                >
                  <Mail size={18} style={{ color: theme.accent }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted">
                    Email
                  </div>
                  <div className="font-display font-semibold truncate text-ink">
                    {data.contact.email}
                  </div>
                </div>
              </a>
              <a
                href={`tel:${data.contact.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 p-4 rounded-xl border transition-colors group"
                style={{
                  background: 'var(--bg-card)',
                  borderColor: 'var(--bg-border)',
                  backdropFilter: 'blur(8px)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = theme.accent
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = ''
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: `${theme.accent}20`, border: `1px solid ${theme.accent}50` }}
                >
                  <Phone size={18} style={{ color: theme.accent }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted">
                    Phone
                  </div>
                  <div className="font-display font-semibold text-ink">
                    {data.contact.phone}
                  </div>
                </div>
              </a>
              <div
                className="flex items-start gap-3 p-4 rounded-xl border"
                style={{
                  background: 'var(--bg-card)',
                  borderColor: 'var(--bg-border)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${theme.accent}20`, border: `1px solid ${theme.accent}50` }}
                >
                  <MapPin size={18} style={{ color: theme.accent }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted">
                    Address
                  </div>
                  <div className="text-sm text-ink">
                    {data.contact.address}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

          </>
        )}

        {/* Back link — dynamic based on parent category */}
        <div className="text-center">
          <Link
            to={`/category/${data.parent?.slug || 'digital-marketing'}`}
            className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-cyan-neon transition-colors"
          >
            <ArrowLeft size={14} />
            Back to {data.parent?.label || 'Digital Marketing'}
          </Link>
        </div>
      </main>

      {/* Talk to Us → schedule-a-call modal */}
      <ScheduleCallModal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        topic={data.name}
        theme={theme}
      />

      <Footer />
    </div>
  )
}
