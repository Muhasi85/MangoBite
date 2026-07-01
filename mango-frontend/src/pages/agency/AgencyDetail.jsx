import { useParams, Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  ChevronRight, Home as HomeIcon, ArrowLeft, ArrowRight,
  Check, Sparkles, Layers, Building2,
} from 'lucide-react'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/layout/Footer'
import { agencyContent } from '../../data/agencyContent'
import { agencyDetail } from '../../data/agencyDetail'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

export default function AgencyDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const toast = useToast()

  const data = agencyContent[slug]
  const detail = agencyDetail[slug]

  // Scroll to top when the page (or topic) changes.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  // If there's no detail content for this slug, send the user back to the
  // agency page (or home if that doesn't exist either).
  if (!detail || !data) {
    return (
      <div className="min-h-screen bg-bg-base">
        <Navbar />
        <main className="max-w-4xl mx-auto px-6 py-32 text-center">
          <h1 className="font-display font-bold text-5xl text-gradient-mango mb-4">
            Coming Soon
          </h1>
          <p className="text-ink-muted">Detailed information for this topic is being prepared.</p>
          <Link
            to={data ? `/agency/${slug}` : '/'}
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg font-display font-semibold text-sm bg-bg-card border border-bg-border hover:border-cyan-neon transition-colors"
          >
            <ArrowLeft size={14} /> Back
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const { theme } = data

  // Reuse the agency page's "Know More" CTA product for the bottom call-to-action.
  const knowMoreProduct = data.services_cta?.knowMore
  const talkProduct = data.services_cta?.talkToUs

  const handleCtaClick = (ctaProduct) => {
    if (!ctaProduct) return
    addItem(
      { ...ctaProduct, theme: { from: theme.from, to: theme.to } },
      1
    )
    toast.success(
      `${ctaProduct.title.split('—')[1]?.trim() || 'Added'}`,
      'Proceeding to secure payment',
      { duration: 2000 }
    )
    navigate('/checkout')
  }

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.55, delay },
  })

  return (
    <div className="min-h-screen bg-bg-base">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <nav className="flex items-center gap-2 text-xs font-mono text-ink-muted uppercase tracking-widest flex-wrap">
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
          <Link to={`/agency/${slug}`} className="hover:text-cyan-neon transition-colors">
            {data.name}
          </Link>
          <ChevronRight size={12} className="text-ink-dim" />
          <span style={{ color: theme.accent }}>About</span>
        </nav>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden mb-16 p-8 md:p-16"
          style={{
            background: `
              radial-gradient(ellipse at top right, ${theme.from}35, transparent 55%),
              radial-gradient(ellipse at bottom left, ${theme.to}30, transparent 55%),
              var(--bg-card)
            `,
            border: `2px solid ${theme.from}50`,
            boxShadow: `0 12px 40px ${theme.from}25, inset 0 1px 0 rgba(255,255,255,0.5)`,
          }}
        >
          {/* Grid texture */}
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
          <div className="relative max-w-3xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest mb-6"
              style={{
                background: `${theme.from}1A`,
                border: `1px solid ${theme.from}40`,
                color: theme.accent,
              }}
            >
              <Sparkles size={12} /> {detail.hero.eyebrow}
            </div>
            <h1 className="font-display font-bold text-4xl md:text-6xl leading-[1.05] text-gradient-mango mb-6">
              {detail.hero.title}
            </h1>
            <p className="text-ink-muted text-lg md:text-xl leading-relaxed">
              {detail.hero.subtitle}
            </p>
          </div>
        </motion.section>

        {/* OVERVIEW */}
        <motion.section {...fade()} className="mb-20 max-w-4xl">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-ink mb-6">
            {detail.overview.heading}
          </h2>
          <div className="space-y-5">
            {detail.overview.paragraphs.map((p, i) => (
              <p key={i} className="text-ink-muted text-base md:text-lg leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </motion.section>

        {/* SECTIONS (modules / features / capabilities) */}
        {detail.sections.map((section, si) => (
          <motion.section {...fade(0.05)} key={si} className="mb-20">
            <div className="flex items-center gap-2 mb-8">
              <Layers size={18} style={{ color: theme.accent }} />
              <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">
                {section.heading}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items.map((item, ii) => (
                <div
                  key={ii}
                  className="rounded-2xl border border-bg-border bg-bg-card p-6 transition-all duration-200 hover:-translate-y-1"
                  style={{ boxShadow: `inset 0 1px 0 ${theme.from}15` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 font-display font-bold text-sm"
                    style={{
                      background: `${theme.from}1A`,
                      border: `1px solid ${theme.from}40`,
                      color: theme.accent,
                    }}
                  >
                    {ii + 1}
                  </div>
                  <h3 className="font-display font-semibold text-lg text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="text-ink-muted text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>
        ))}

        {/* BENEFITS */}
        <motion.section {...fade(0.05)} className="mb-20">
          <div className="flex items-center gap-2 mb-8">
            <Check size={18} style={{ color: theme.accent }} />
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">
              {detail.benefits.heading}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {detail.benefits.items.map((b, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-bg-border bg-bg-card p-5"
              >
                <div
                  className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                  style={{ background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }}
                >
                  <Check size={14} color="#07070C" strokeWidth={3} />
                </div>
                <p className="text-ink-muted text-sm md:text-base leading-relaxed">{b}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* USE CASES */}
        <motion.section {...fade(0.05)} className="mb-20">
          <div className="flex items-center gap-2 mb-8">
            <Building2 size={18} style={{ color: theme.accent }} />
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">
              {detail.useCases.heading}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {detail.useCases.items.map((u, i) => (
              <div
                key={i}
                className="rounded-2xl p-6 border"
                style={{
                  background: `linear-gradient(160deg, ${theme.from}12, transparent)`,
                  borderColor: `${theme.from}30`,
                }}
              >
                <div className="font-display font-bold text-lg text-ink mb-2">
                  {u.sector}
                </div>
                <div className="text-ink-muted text-sm leading-relaxed">
                  {u.detail}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          {...fade(0.05)}
          className="relative rounded-3xl overflow-hidden p-8 md:p-14 text-center"
          style={{
            background: `
              radial-gradient(ellipse at center, ${theme.from}25, transparent 65%),
              var(--bg-card)
            `,
            border: `2px solid ${theme.from}40`,
          }}
        >
          <h2 className="font-display font-bold text-2xl md:text-4xl text-gradient-mango mb-4 max-w-2xl mx-auto">
            {detail.cta.heading}
          </h2>
          <p className="text-ink-muted text-base md:text-lg max-w-2xl mx-auto mb-8">
            {detail.cta.body}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {knowMoreProduct && (
              <button
                onClick={() => handleCtaClick(knowMoreProduct)}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-sm transition-all duration-200"
                style={{
                  background: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
                  color: '#07070C',
                  boxShadow: `0 8px 24px ${theme.from}40`,
                }}
              >
                Get the Brochure — ₹{knowMoreProduct.price}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
              </button>
            )}
            {talkProduct && (
              <button
                onClick={() => handleCtaClick(talkProduct)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-sm border transition-all duration-200 hover:border-cyan-neon"
                style={{ borderColor: `${theme.from}50`, color: theme.accent }}
              >
                Talk to Us — ₹{talkProduct.price}
              </button>
            )}
          </div>

          <div className="mt-8">
            <Link
              to={`/agency/${slug}`}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-ink-muted hover:text-cyan-neon transition-colors"
            >
              <ArrowLeft size={12} /> Back to {data.name}
            </Link>
          </div>
        </motion.section>

      </main>
      <Footer />
    </div>
  )
}
