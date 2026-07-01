import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Sparkles, Zap, ShieldCheck, Headphones, Star, Code2,
  Smartphone, LayoutDashboard, ShoppingBag, GraduationCap, Puzzle,
  Flame, TrendingUp, Rocket, Award
} from 'lucide-react'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/layout/Footer'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import GlowOrb from '../../components/effects/GlowOrb'
import Counter from '../../components/ui/Counter'
import ProductCard from '../../components/product/ProductCard'
import Typewriter from '../../components/effects/Typewriter'
import Marquee from '../../components/effects/Marquee'
import HeroVideo from '../../components/effects/HeroVideo'
import { generateProducts, homeFeaturedCategories } from '../../data/products'

const categoryIcons = {
  Code2, Smartphone, LayoutDashboard, ShoppingBag, GraduationCap, Puzzle,
}

const colorMap = {
  cyan: { accent: '#00F0FF', bg: 'rgba(0, 240, 255, 0.1)', border: 'rgba(0, 240, 255, 0.3)' },
  mango: { accent: '#FFD60A', bg: 'rgba(255, 214, 10, 0.1)', border: 'rgba(255, 214, 10, 0.3)' },
  purple: { accent: '#B026FF', bg: 'rgba(176, 38, 255, 0.1)', border: 'rgba(176, 38, 255, 0.3)' },
}

export default function Home() {
  const trendingProducts = generateProducts('trending', 8)
  const newProducts = generateProducts('new', 4)

  return (
    <div className="min-h-screen bg-bg-base relative overflow-hidden">
      <div className="fixed inset-0 grid-bg opacity-30 animate-grid-move pointer-events-none" />
      <div className="fixed inset-0 scanline opacity-40 pointer-events-none" />

      {/* HERO VIDEO — positioned absolutely so it extends behind the navbar too */}
      <div className="absolute top-0 left-0 right-0 h-[900px] z-0 pointer-events-none">
        <HeroVideo src="/hero-video.mp4" overlay="theme" />
      </div>

      <div className="relative z-10">
        <Navbar transparent />

        {/* HERO SECTION — video already drawn behind, just add content */}
        <section className="relative w-full">
          {/* Hero content sits on top of the video */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 md:pt-32 pb-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative flex flex-col items-center text-center max-w-5xl mx-auto"
            >
              <Badge variant="cyan" icon={Sparkles}>Premium Digital Assets Marketplace</Badge>

              <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight mt-8">
                <span className="text-ink" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.6)' }}>Discover</span>{' '}
                <span className="text-gradient-mango">Premium</span>
                <br />
                <span className="relative inline-block" style={{ paddingBottom: '0.28em' }}>
                  <span className="text-gradient-cyber">Digital Assets</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="absolute left-0 right-0 h-1 origin-left rounded-full"
                    style={{
                      bottom: '0.04em',
                      background: 'linear-gradient(90deg, #00F0FF, #FFD60A, #B026FF)',
                    }}
                  />
                </span>
              </h1>

              <p
                className="text-ink-muted text-lg md:text-xl mt-8 leading-relaxed max-w-2xl"
                style={{ textShadow: '0 2px 16px rgba(0,0,0,0.7)' }}
              >
                High-quality code scripts, app templates, plugins, and software solutions.
                Build faster with our premium IT products trusted by{' '}
                <span className="text-mango font-semibold">10,000+ developers</span>.
              </p>

              <div className="flex flex-wrap gap-4 mt-10 justify-center">
                <Link to="/category/web-app-dev">
                  <Button variant="primary" icon={Rocket} size="lg">Start Shopping</Button>
                </Link>
                <Link to="/category/all">
                  <Button variant="ghost" icon={LayoutDashboard} size="lg">Explore Categories</Button>
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-mono uppercase tracking-widest text-ink-muted">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} fill="#FFD60A" className="text-mango" strokeWidth={0} />
                    ))}
                  </div>
                  <span>4.9/5 from 2,400+ reviews</span>
                </div>
                <span className="text-cyan-neon">●</span>
                <span>Instant Download</span>
                <span className="text-mango">●</span>
                <span>Lifetime Access</span>
                <span className="text-purple-neon">●</span>
                <span>100% Money Back</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* STATS */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard value="10K+" label="Developers" color="mango" icon={Award} />
            <StatCard value="5000+" label="Digital Assets" color="cyan" icon={Sparkles} />
            <StatCard value="100%" label="Quality Checked" color="purple" icon={ShieldCheck} />
            <StatCard value="24/7" label="Instant Access" color="mango" icon={Zap} />
          </div>
        </section>

        {/* FEATURED CATEGORIES */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-neon mb-3">
                // Browse by Category
              </div>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-ink leading-[1.15] pb-2">
                Find what you{' '}
                <Typewriter
                  words={['need', 'love', 'use daily', 'launch fast', 'build with', 'ship with']}
                  typeSpeed={90}
                  deleteSpeed={45}
                  pauseAfterType={1600}
                  pauseAfterDelete={300}
                  gradient
                />
              </h2>
              <p className="text-ink-muted mt-3 max-w-lg">
                Pick a category to start exploring our curated collection of digital assets.
              </p>
            </div>
            <Link
              to="/category/all"
              className="text-sm font-display font-semibold text-cyan-neon flex items-center gap-2 hover:gap-3 transition-all duration-200"
            >
              View All Categories
              <ArrowRight size={16} strokeWidth={2.5} />
            </Link>
          </div>

          <Marquee speed={45} gap="gap-4" pauseOnHover fadeEdges>
            {homeFeaturedCategories.map((cat, idx) => {
              const Icon = categoryIcons[cat.icon] || Code2
              const c = colorMap[cat.color]
              return (
                <Link key={cat.slug} to={`/category/${cat.slug}`} className="block">
                  <div
                    className="group relative w-56 h-56 rounded-2xl p-5 flex flex-col justify-between overflow-hidden bg-bg-card border border-bg-border"
                    style={{
                      transition: 'transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.3s, box-shadow 0.3s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = c.accent
                      e.currentTarget.style.boxShadow = `0 0 32px ${c.accent}50, 0 8px 32px rgba(0,0,0,0.3)`
                      e.currentTarget.style.transform = 'scale(1.08)'
                      e.currentTarget.style.zIndex = '10'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = ''
                      e.currentTarget.style.boxShadow = 'none'
                      e.currentTarget.style.transform = 'scale(1)'
                      e.currentTarget.style.zIndex = '1'
                    }}
                  >
                    <div
                      className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full transition-all duration-500 group-hover:scale-150"
                      style={{
                        background: `radial-gradient(circle, ${c.accent}30, transparent 70%)`,
                        filter: 'blur(20px)',
                      }}
                    />
                    <div
                      className="relative w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: c.bg,
                        border: `1px solid ${c.border}`,
                      }}
                    >
                      <Icon size={20} strokeWidth={2} style={{ color: c.accent }} />
                    </div>
                    <div className="relative">
                      <div className="font-display font-bold text-sm text-ink leading-tight">{cat.name}</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-1">
                        {cat.count} items
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </Marquee>
        </section>

        TRENDING PRODUCTS
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <Badge variant="mango" icon={Flame}>Trending Now</Badge>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-ink leading-tight mt-4">
                Most loved this week
              </h2>
              <p className="text-ink-muted mt-3 max-w-lg">
                The templates and tools every developer is talking about right now.
              </p>
            </div>
            <Link
              to="/category/trending"
              className="text-sm font-display font-semibold text-mango flex items-center gap-2 hover:gap-3 transition-all duration-200"
            >
              View All Trending
              <ArrowRight size={16} strokeWidth={2.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trendingProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </section>

        {/* WHY MANGOBITE - Features */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <Badge variant="purple" icon={Sparkles}>Why MangoBite</Badge>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-gradient-mango leading-tight mt-4">
              Built for developers, by developers
            </h2>
            <p className="text-ink-muted mt-4">
              Everything you need to ship faster, with quality you can trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <FeatureCard
              icon={Zap}
              title="Lightning Fast"
              desc="Download instantly. No waiting, no queues. Get your assets in seconds."
              color="cyan"
            />
            <FeatureCard
              icon={ShieldCheck}
              title="Quality Checked"
              desc="Every asset hand-reviewed. We test before we list — no broken code shipped."
              color="mango"
            />
            <FeatureCard
              icon={TrendingUp}
              title="Always Updated"
              desc="Free lifetime updates. Authors keep templates fresh with latest dependencies."
              color="purple"
            />
            <FeatureCard
              icon={Headphones}
              title="24/7 Support"
              desc="Real humans, real help. Hit a roadblock? Our team responds in under an hour."
              color="cyan"
            />
          </div>
        </section>

        {/* NEW ARRIVALS */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <Badge variant="cyan" icon={Sparkles}>Fresh Drops</Badge>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-ink leading-tight mt-4">
                New <span className="text-gradient-mango">arrivals</span>
              </h2>
            </div>
            <Link
              to="/category/new"
              className="text-sm font-display font-semibold text-cyan-neon flex items-center gap-2 hover:gap-3 transition-all duration-200"
            >
              See Everything New
              <ArrowRight size={16} strokeWidth={2.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {newProducts.map((product, idx) => (
              <ProductCard key={product.id} product={{ ...product, isNew: true }} index={idx} />
            ))}
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div
            className="relative rounded-3xl overflow-hidden p-12 md:p-16 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.08) 0%, rgba(176, 38, 255, 0.08) 50%, rgba(255, 214, 10, 0.08) 100%)',
              border: '1px solid rgba(0, 240, 255, 0.2)',
            }}
          >
            <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
            <GlowOrb color="cyan" size={300} style={{ top: '-100px', left: '10%' }} />
            <GlowOrb color="mango" size={300} style={{ bottom: '-100px', right: '10%' }} />

            <div className="relative">
              <Badge variant="mango" icon={Sparkles}>Become a Seller</Badge>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-gradient-mango leading-tight mt-5 max-w-2xl mx-auto">
                Got templates to sell? <br /> Join MangoBite.
              </h2>
              <p className="text-ink-muted mt-4 max-w-xl mx-auto">
                Earn up to 70% commission on every sale. Reach 10,000+ developers worldwide.
                Get paid monthly with zero hidden fees.
              </p>
              <div className="flex flex-wrap gap-3 mt-8 justify-center">
                <Link to="/signup/seller">
                  <Button variant="primary" icon={Rocket} size="lg">Start Selling</Button>
                </Link>
                <Link to="/login/seller">
                  <Button variant="ghost" size="lg">I'm Already a Seller</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}

function StatCard({ value, label, color, icon: Icon }) {
  const colors = {
    mango: '#FFD60A',
    cyan: '#00F0FF',
    purple: '#B026FF',
  }
  const accent = colors[color]

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="relative rounded-2xl p-6 bg-bg-card border border-bg-border overflow-hidden group"
    >
      <div
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle, ${accent}, transparent 70%)` }}
      />
      <div
        className="relative w-10 h-10 rounded-lg flex items-center justify-center mb-4"
        style={{
          background: `${accent}15`,
          border: `1px solid ${accent}40`,
        }}
      >
        <Icon size={18} strokeWidth={2} style={{ color: accent }} />
      </div>
      <div
        className="relative font-display font-bold text-4xl md:text-5xl"
        style={{ color: accent, textShadow: `0 0 24px ${accent}40` }}
      >
        <Counter value={value} />
      </div>
      <div className="text-xs font-mono uppercase tracking-widest text-ink-muted mt-2">
        {label}
      </div>
    </motion.div>
  )
}

function FeatureCard({ icon: Icon, title, desc, color }) {
  const colors = {
    mango: '#FFD60A',
    cyan: '#00F0FF',
    purple: '#B026FF',
  }
  const accent = colors[color]

  return (
    <Card hoverable={true} className="relative overflow-hidden group">
      <div
        className="absolute -bottom-16 -right-16 w-32 h-32 rounded-full opacity-15 group-hover:opacity-40 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle, ${accent}, transparent 70%)` }}
      />
      <div
        className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{
          background: `${accent}15`,
          border: `1px solid ${accent}40`,
        }}
      >
        <Icon size={22} strokeWidth={2} style={{ color: accent }} />
      </div>
      <h3 className="font-display font-bold text-xl text-ink relative">{title}</h3>
      <p className="text-sm text-ink-muted mt-2 leading-relaxed relative">{desc}</p>
    </Card>
  )
}
