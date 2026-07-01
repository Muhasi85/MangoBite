import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Store, ArrowRight, Sparkles, Zap, TrendingUp, Code2, Award, Headphones } from 'lucide-react'
import Logo from '../../components/ui/Logo'
import GlowOrb from '../../components/effects/GlowOrb'
import Badge from '../../components/ui/Badge'

export default function Login() {
  const location = useLocation()
  const intent = location.state?.intent

  return (
    <div className="min-h-screen bg-bg-base relative overflow-hidden">
      <div className="fixed inset-0 grid-bg opacity-25 pointer-events-none" />
      <div className="fixed inset-0 scanline opacity-30 pointer-events-none" />
      <GlowOrb color="cyan" size={500} style={{ top: '5%', left: '-100px' }} />
      <GlowOrb color="mango" size={500} style={{ top: '40%', right: '-100px', animationDelay: '2s' }} />
      <GlowOrb color="purple" size={400} style={{ bottom: '0%', left: '40%', animationDelay: '4s' }} />

      <header className="relative z-10 max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link to="/"><Logo size="md" /></Link>
        <Link
          to="/"
          className="text-xs font-mono uppercase tracking-widest text-ink-muted hover:text-cyan-neon transition-colors"
        >
          ← Back to MangoBite
        </Link>
      </header>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <Badge variant="cyan" icon={Sparkles}>
            {intent === 'checkout' ? 'Almost There!' : 'Welcome Back'}
          </Badge>
          <h1 className="font-display font-bold text-4xl md:text-6xl leading-[1.05] tracking-tight mt-5">
            {intent === 'checkout' ? (
              <>Log in to <br /><span className="text-gradient-mango">complete checkout</span></>
            ) : (
              <>How are you using <br /><span className="text-gradient-mango">MangoBite?</span></>
            )}
          </h1>
          <p className="text-ink-muted text-lg mt-5">
            {intent === 'checkout'
              ? 'Your cart is saved. Choose your account type to continue with your purchase.'
              : 'Choose your portal to continue. Both buyers and sellers have their own dedicated experience.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12 max-w-4xl mx-auto">
          {/* BUYER */}
          <RoleCard
            role="buyer"
            title="I'm a Buyer"
            subtitle="Discover & download premium digital assets"
            icon={ShoppingBag}
            color="cyan"
            features={[
              { icon: Zap, label: 'Instant downloads after purchase' },
              { icon: Award, label: 'Quality-checked premium templates' },
              { icon: Headphones, label: 'Track orders, wishlist & reviews' },
            ]}
            loginHref="/login/buyer"
            signupHref="/signup/buyer"
            forwardState={location.state}
            highlight={intent === 'checkout'}
            delay={0}
          />

          {/* SELLER */}
          <RoleCard
            role="seller"
            title="I'm a Seller"
            subtitle="Sell your templates to 10,000+ developers"
            icon={Store}
            color="mango"
            features={[
              { icon: TrendingUp, label: 'Earn 70% commission on every sale' },
              { icon: Code2, label: 'Upload unlimited products' },
              { icon: Sparkles, label: 'Monthly payouts, zero hidden fees' },
            ]}
            loginHref="/login/seller"
            signupHref="/signup/seller"
            forwardState={null}
            delay={0.1}
          />
        </div>

        <div className="text-center mt-10 text-xs font-mono uppercase tracking-widest text-ink-dim">
          Need help? Email{' '}
          <a href="mailto:hr@mangobite.com" className="text-cyan-neon hover:underline">
            hr@mangobite.com
          </a>
        </div>
      </div>
    </div>
  )
}

function RoleCard({ role, title, subtitle, icon: Icon, color, features, loginHref, signupHref, forwardState, highlight, delay }) {
  const colors = {
    cyan: { accent: '#00F0FF', bg: 'rgba(0, 240, 255, 0.1)', border: 'rgba(0, 240, 255, 0.3)', glow: 'rgba(0, 240, 255, 0.3)' },
    mango: { accent: '#FFD60A', bg: 'rgba(255, 214, 10, 0.1)', border: 'rgba(255, 214, 10, 0.3)', glow: 'rgba(255, 214, 10, 0.3)' },
  }
  const c = colors[color]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group relative rounded-3xl overflow-hidden flex flex-col transition-all duration-300"
      style={{
        background: 'rgba(14, 14, 24, 0.85)',
        backdropFilter: 'blur(24px)',
        border: highlight ? `1px solid ${c.accent}` : '1px solid rgba(35, 35, 58, 1)',
        boxShadow: highlight
          ? `0 12px 40px rgba(0,0,0,0.3), 0 0 40px ${c.glow}`
          : '0 12px 40px rgba(0,0,0,0.3)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = c.accent
        e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.3), 0 0 40px ${c.glow}`
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={(e) => {
        if (highlight) return
        e.currentTarget.style.borderColor = ''
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {highlight && (
        <div
          className="absolute top-3 right-3 z-10 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded"
          style={{
            background: c.accent,
            color: '#07070C',
            boxShadow: `0 0 12px ${c.glow}`,
          }}
        >
          Continue Here
        </div>
      )}
      {/* Top accent strip */}
      <div className="h-1" style={{ background: `linear-gradient(90deg, ${c.accent}, transparent)` }} />

      {/* Decorative glow */}
      <div
        className="absolute -top-20 -right-20 w-60 h-60 rounded-full pointer-events-none transition-opacity duration-500 opacity-30 group-hover:opacity-60"
        style={{ background: `radial-gradient(circle, ${c.bg}, transparent 70%)`, filter: 'blur(40px)' }}
      />

      <div className="relative p-7 flex flex-col h-full">
        {/* Icon */}
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${c.accent}, ${c.accent}88)`,
            boxShadow: `0 0 24px ${c.glow}`,
          }}
        >
          <Icon size={26} className="text-bg-base" strokeWidth={2.5} />
        </div>

        <h3 className="font-display font-bold text-2xl text-ink mt-5">{title}</h3>
        <p className="text-ink-muted text-sm mt-1.5">{subtitle}</p>

        {/* Feature list */}
        <div className="mt-6 space-y-3 flex-1">
          {features.map((f, idx) => {
            const FIcon = f.icon
            return (
              <div key={idx} className="flex items-start gap-3 text-sm">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: c.bg, border: `1px solid ${c.border}` }}
                >
                  <FIcon size={13} style={{ color: c.accent }} strokeWidth={2} />
                </div>
                <span className="text-ink-muted leading-snug">{f.label}</span>
              </div>
            )
          })}
        </div>

        {/* Actions */}
        <div className="mt-7 space-y-2.5">
          <Link
            to={loginHref}
            state={forwardState}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold text-sm transition-all duration-300"
            style={{
              background: `linear-gradient(135deg, ${c.accent}, ${c.accent}cc)`,
              color: '#07070C',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 0 24px ${c.glow}`
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Log In
            <ArrowRight size={14} strokeWidth={2.5} />
          </Link>
          <Link
            to={signupHref}
            state={forwardState}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-display font-semibold text-sm border border-bg-border text-ink-muted hover:text-ink hover:border-ink-dim transition-all duration-200"
          >
            Or Create Account
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
