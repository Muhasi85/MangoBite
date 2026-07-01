import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Sparkles, Shield, Zap, TrendingUp } from 'lucide-react'
import Logo from '../ui/Logo'
import GlowOrb from '../effects/GlowOrb'

export default function AuthLayout({ children, side = 'buyer', title, subtitle }) {
  const isSeller = side === 'seller'

  const buyerHighlights = [
    { icon: Zap, label: 'Instant downloads on every purchase', color: '#00F0FF' },
    { icon: Shield, label: 'Quality-checked premium assets', color: '#FFD60A' },
    { icon: TrendingUp, label: 'Track orders & wishlist', color: '#B026FF' },
  ]

  const sellerHighlights = [
    { icon: TrendingUp, label: 'Earn 70% on every sale', color: '#FFD60A' },
    { icon: Sparkles, label: 'Reach 10,000+ developers', color: '#00F0FF' },
    { icon: Shield, label: 'Monthly payouts, no hidden fees', color: '#B026FF' },
  ]

  const highlights = isSeller ? sellerHighlights : buyerHighlights

  return (
    <div className="min-h-screen bg-bg-base relative overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 grid-bg opacity-25 pointer-events-none" />
      <div className="fixed inset-0 scanline opacity-30 pointer-events-none" />

      {/* Top bar */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link to="/">
          <Logo size="md" />
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-ink-muted hover:text-cyan-neon transition-colors"
        >
          <ArrowLeft size={12} strokeWidth={2.5} />
          Back to MangoBite
        </Link>
      </header>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 max-w-7xl mx-auto px-6 py-8 lg:py-16 min-h-[calc(100vh-80px)]">
        {/* LEFT: Brand panel (hidden on mobile) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="hidden lg:flex flex-col justify-center relative"
        >
          <GlowOrb
            color={isSeller ? 'mango' : 'cyan'}
            size={500}
            style={{ top: '5%', left: '-50px' }}
          />
          <GlowOrb
            color="purple"
            size={400}
            style={{ bottom: '5%', left: '20%', animationDelay: '2s' }}
          />

          <div className="relative">
            <div className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-neon mb-3">
              {isSeller ? '// Seller Portal' : '// Buyer Portal'}
            </div>
            <h1 className="font-display font-bold text-5xl xl:text-6xl leading-[1.05] tracking-tight">
              <span className="text-ink">Welcome to</span>
              <br />
              <span className="text-gradient-mango">MangoBite</span>
            </h1>
            <p className="text-ink-muted text-lg mt-5 max-w-md leading-relaxed">
              {isSeller
                ? 'Sell your templates and digital products to thousands of developers worldwide. Build your business with us.'
                : 'Discover premium templates, plugins, and digital assets crafted by the world\'s top creators.'}
            </p>

            {/* Highlights */}
            <div className="mt-10 space-y-4">
              {highlights.map((h, idx) => {
                const Icon = h.icon
                return (
                  <motion.div
                    key={h.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${h.color}15`,
                        border: `1px solid ${h.color}40`,
                      }}
                    >
                      <Icon size={18} style={{ color: h.color }} strokeWidth={2} />
                    </div>
                    <span className="text-ink font-display font-semibold">{h.label}</span>
                  </motion.div>
                )
              })}
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-4 max-w-md">
              <StatMini value="10K+" label="Developers" color="#FFD60A" />
              <StatMini value="5000+" label="Assets" color="#00F0FF" />
              <StatMini value="4.9★" label="Rating" color="#B026FF" />
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Form panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{
              background: 'rgba(14, 14, 24, 0.85)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(35, 35, 58, 1)',
              boxShadow: '0 20px 80px rgba(0,0,0,0.4), 0 0 60px rgba(0, 240, 255, 0.08)',
            }}
          >
            {/* Top accent */}
            <div
              className="h-1"
              style={{
                background: isSeller
                  ? 'linear-gradient(90deg, #B026FF, #FFD60A, #00F0FF)'
                  : 'linear-gradient(90deg, #00F0FF, #FFD60A, #B026FF)',
              }}
            />

            <div className="p-8 md:p-10">
              {title && (
                <div>
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-ink leading-tight">
                    {title}
                  </h2>
                  {subtitle && (
                    <p className="text-ink-muted mt-2">{subtitle}</p>
                  )}
                </div>
              )}
              <div className={title ? 'mt-7' : ''}>
                {children}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function StatMini({ value, label, color }) {
  return (
    <div>
      <div className="font-display font-bold text-2xl" style={{ color }}>
        {value}
      </div>
      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-1">
        {label}
      </div>
    </div>
  )
}
