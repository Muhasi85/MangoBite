import { useState, useMemo, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight, Home as HomeIcon, Star, ShoppingCart, Heart, Share2,
  Download, Shield, RefreshCw, Headphones, Check, Eye, ZoomIn,
  Code, MessageSquare, FileText, Sparkles, Zap, ChevronLeft,
  ChevronRight as ChevronRightIcon, Award, Clock
} from 'lucide-react'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/layout/Footer'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import GlowOrb from '../../components/effects/GlowOrb'
import ProductCard from '../../components/product/ProductCard'
import { generateProducts } from '../../data/products'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const tabs = [
  { id: 'description', label: 'Description', icon: FileText },
  { id: 'features', label: 'Features', icon: Sparkles },
  { id: 'reviews', label: 'Reviews', icon: MessageSquare },
  { id: 'support', label: 'Support', icon: Headphones },
]

const dummyReviews = [
  { name: 'Arjun Krishnan', rating: 5, date: '2 weeks ago', avatar: 'A', comment: 'Absolutely solid template. Clean code, great documentation, and the design system is well thought out. Saved me weeks of work.' },
  { name: 'Priya Subramaniam', rating: 5, date: '1 month ago', avatar: 'P', comment: 'Best purchase I made this year. The seller was super responsive to my questions and even pushed a small fix for me within a day.' },
  { name: 'Karthik Murugan', rating: 4, date: '1 month ago', avatar: 'K', comment: 'Really good template overall. Lost one star because the dark mode could be more polished, but the light mode is gorgeous.' },
  { name: 'Divya Ramesh', rating: 5, date: '2 months ago', avatar: 'D', comment: 'Exactly what I needed for my client project. Easy to customize, well-organized files, and the gradient system is chef\'s kiss 🔥' },
]

const dummyFeatures = [
  'Fully responsive design (mobile, tablet, desktop)',
  'Built with modern stack — React 18, Vite, Tailwind CSS',
  'Dark mode and light mode out of the box',
  'Includes 40+ pre-built components',
  '12 ready-to-use page templates',
  'Custom hooks and utilities',
  'Animated micro-interactions with Framer Motion',
  'Authentication flows (login, signup, forgot password)',
  'Dashboard layout with collapsible sidebar',
  'Comprehensive documentation included',
  'Free lifetime updates',
  'Commercial license — use in unlimited projects',
]

export default function Product() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { isAuthed } = useAuth()
  const toast = useToast()
  const [activeTab, setActiveTab] = useState('description')
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [qty, setQty] = useState(1)
  const [justAdded, setJustAdded] = useState(false)
  const [wishlisted, setWishlisted] = useState(false)
  const [licenseType, setLicenseType] = useState('regular')

  // Deterministic product based on id
  const product = useMemo(() => {
    const all = generateProducts(id || 'p', 1)
    return all[0]
  }, [id])

  const related = useMemo(() => generateProducts(`rel-${id}`, 4), [id])

  // Reset gallery to first slide whenever we switch products.
  useEffect(() => {
    setGalleryIndex(0)
  }, [id])

  // Gallery — uses product.gallery (array of imported images) when available;
  // falls back to 5 gradient placeholder slots in the product's theme colors.
  const gallery = useMemo(() => {
    if (Array.isArray(product.gallery) && product.gallery.length > 0) {
      return product.gallery.map((src) => ({
        src,
        from: product.theme.from,
        to: product.theme.to,
      }))
    }
    return [
      { from: product.theme.from, to: product.theme.to },
      { from: product.theme.to, to: product.theme.from },
      { from: product.theme.from, to: '#07070C' },
      { from: '#07070C', to: product.theme.to },
      { from: product.theme.from, to: product.theme.to },
    ]
  }, [product])

  const regularPrice = product.price
  const extendedPrice = product.price * 5
  const currentPrice = licenseType === 'extended' ? extendedPrice : regularPrice

  const handleAddToCart = () => {
    addItem({ ...product, price: currentPrice }, qty)
    setJustAdded(true)
    toast.cart(
      'Added to cart!',
      `${qty} × ${product.title} · ₹${(currentPrice * qty).toLocaleString()}`,
      { thumbnail: product.theme, duration: 2800 }
    )
    setTimeout(() => setJustAdded(false), 1800)
  }

  const handleBuyNow = () => {
    addItem({ ...product, price: currentPrice }, qty)
    if (!isAuthed) {
      toast.info('Please log in', 'Log in to complete your purchase', { duration: 2500 })
      navigate('/login', { state: { from: '/checkout', intent: 'checkout' } })
      return
    }
    toast.success('Heading to checkout', 'Your item is ready to buy.', { duration: 1500 })
    navigate('/checkout')
  }

  return (
    <div className="min-h-screen bg-bg-base relative overflow-hidden">
      <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none" />
      <GlowOrb color="cyan" size={500} style={{ top: '10%', left: '-100px' }} />
      <GlowOrb color="mango" size={400} style={{ top: '40%', right: '-100px', animationDelay: '2s' }} />
      <GlowOrb color="purple" size={400} style={{ bottom: '10%', left: '40%', animationDelay: '4s' }} />

      <div className="relative z-10">
        <Navbar />

        <section className="max-w-7xl mx-auto px-6 pt-8 pb-12">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-ink-muted">
            <Link to="/" className="flex items-center gap-1 hover:text-cyan-neon transition-colors">
              <HomeIcon size={12} />
              Home
            </Link>
            <ChevronRight size={12} className="text-ink-dim" />
            <Link to="/category/all" className="text-ink-dim hover:text-cyan-neon transition-colors">Products</Link>
            <ChevronRight size={12} className="text-ink-dim" />
            <span className="text-cyan-neon truncate max-w-[200px]">{product.title}</span>
          </nav>
        </section>

        {/* Main grid: gallery + info */}
        <section className="max-w-7xl mx-auto px-6 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-8">
            {/* LEFT: Gallery */}
            <div>
              {/* Main image */}
              {gallery[galleryIndex].src ? (
                /* REAL IMAGE — all gallery images are pre-processed to a uniform
                   16:10 aspect ratio (padded with matching backgrounds). The box
                   is a fixed 16:10 and object-contain guarantees the FULL image
                   always shows with zero cropping, even if an image isn't exactly
                   16:10. Same box size on every slide, no white gaps for the
                   padded images. */
                <div
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden group bg-white"
                  style={{
                    boxShadow: `0 12px 60px rgba(0,0,0,0.4), 0 0 80px ${product.theme.from}30`,
                  }}
                >
                  <img
                    src={gallery[galleryIndex].src}
                    alt={`${product.title} — screenshot ${galleryIndex + 1}`}
                    className="absolute inset-0 w-full h-full object-contain"
                    loading="eager"
                  />

                  {/* Arrow controls */}
                  <button
                    onClick={() => setGalleryIndex((i) => (i === 0 ? gallery.length - 1 : i - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/70 transition-all duration-200 opacity-0 group-hover:opacity-100"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={18} strokeWidth={2.5} />
                  </button>
                  <button
                    onClick={() => setGalleryIndex((i) => (i === gallery.length - 1 ? 0 : i + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/70 transition-all duration-200 opacity-0 group-hover:opacity-100"
                    aria-label="Next"
                  >
                    <ChevronRightIcon size={18} strokeWidth={2.5} />
                  </button>

                  {/* Slide indicator dots */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {gallery.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setGalleryIndex(i)}
                        className="h-1.5 rounded-full transition-all duration-200"
                        style={{
                          width: i === galleryIndex ? '24px' : '8px',
                          background: i === galleryIndex ? 'white' : 'rgba(255,255,255,0.4)',
                        }}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                /* PLACEHOLDER — styled gradient box at fixed 16:10 with grid,
                   noise, and "Product to be added" message. */
                <div
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden group"
                  style={{
                    background: `linear-gradient(135deg, ${gallery[galleryIndex].from} 0%, ${gallery[galleryIndex].to} 100%)`,
                    boxShadow: `0 12px 60px rgba(0,0,0,0.4), 0 0 80px ${product.theme.from}30`,
                  }}
                >
                  {/* Grid pattern */}
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                      `,
                      backgroundSize: '40px 40px',
                    }}
                  />
                  {/* Noise */}
                  <div
                    className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    }}
                  />

                  {/* Center placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center px-6">
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-sm border border-white/20">
                        <Zap size={14} className="text-white" strokeWidth={2.5} />
                        <span className="text-xs font-mono uppercase tracking-widest text-white font-bold">
                          Product to be added
                        </span>
                      </div>
                      <div className="mt-4 text-white/90 font-display font-bold text-2xl md:text-3xl">
                        {product.title}
                      </div>
                      <div className="mt-1 text-white/70 text-sm">
                        Screenshot {galleryIndex + 1} of {gallery.length}
                      </div>
                    </div>
                  </div>

                  {/* Arrow controls */}
                  <button
                    onClick={() => setGalleryIndex((i) => (i === 0 ? gallery.length - 1 : i - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/70 transition-all duration-200 opacity-0 group-hover:opacity-100"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={18} strokeWidth={2.5} />
                  </button>
                  <button
                    onClick={() => setGalleryIndex((i) => (i === gallery.length - 1 ? 0 : i + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/70 transition-all duration-200 opacity-0 group-hover:opacity-100"
                    aria-label="Next"
                  >
                    <ChevronRightIcon size={18} strokeWidth={2.5} />
                  </button>

                  {/* Slide indicator dots */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {gallery.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setGalleryIndex(i)}
                        className="h-1.5 rounded-full transition-all duration-200"
                        style={{
                          width: i === galleryIndex ? '24px' : '8px',
                          background: i === galleryIndex ? 'white' : 'rgba(255,255,255,0.4)',
                        }}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Thumbnails */}
              <div className="grid grid-cols-5 gap-3 mt-4">
                {gallery.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setGalleryIndex(i)}
                    className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-200 ${
                      i === galleryIndex
                        ? 'ring-2 ring-cyan-neon ring-offset-2 ring-offset-bg-base'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${g.from}, ${g.to})`,
                    }}
                  >
                    {g.src ? (
                      <img
                        src={g.src}
                        alt={`Thumbnail ${i + 1}`}
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-[9px] font-mono font-bold text-white/80 uppercase">
                        {i + 1}
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {/* Tabs section */}
              <div className="mt-12">
                <div className="flex items-center gap-1 border-b border-bg-border overflow-x-auto">
                  {tabs.map((tab) => {
                    const Icon = tab.icon
                    const isActive = activeTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative flex items-center gap-2 px-5 py-3 font-display font-semibold text-sm whitespace-nowrap transition-colors duration-200 ${
                          isActive ? 'text-cyan-neon' : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        <Icon size={14} strokeWidth={2.5} />
                        {tab.label}
                        {isActive && (
                          <motion.span
                            layoutId="tab-underline"
                            className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                            style={{
                              background: '#00F0FF',
                              boxShadow: '0 0 8px #00F0FF',
                            }}
                          />
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="py-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      {activeTab === 'description' && <DescriptionTab product={product} />}
                      {activeTab === 'features' && <FeaturesTab />}
                      {activeTab === 'reviews' && <ReviewsTab product={product} />}
                      {activeTab === 'support' && <SupportTab />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* RIGHT: Sticky purchase card */}
            <aside>
              <div className="lg:sticky lg:top-24 space-y-4">
                {/* Main purchase card */}
                <div
                  className="relative rounded-2xl overflow-hidden"
                  style={{
                    background: 'rgba(19, 19, 31, 0.85)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(35, 35, 58, 1)',
                    boxShadow: `0 12px 40px rgba(0,0,0,0.3), 0 0 32px ${product.theme.from}20`,
                  }}
                >
                  {/* Top color strip */}
                  <div
                    className="h-1"
                    style={{
                      background: `linear-gradient(90deg, ${product.theme.from}, ${product.theme.to})`,
                    }}
                  />

                  <div className="p-6">
                    {/* Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {product.isNew && (
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded bg-cyan-neon text-bg-base">New</span>
                      )}
                      {product.isBestseller && (
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded bg-mango text-bg-base">Bestseller</span>
                      )}
                      {product.isPremium && (
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded bg-purple-neon text-white">Premium</span>
                      )}
                    </div>

                    {/* Title */}
                    <h1 className="font-display font-bold text-2xl md:text-3xl text-ink leading-tight">
                      {product.title}
                    </h1>

                    {/* Seller + rating row */}
                    <div className="flex items-center justify-between mt-3 pb-4 border-b border-bg-border">
                      <div className="text-sm">
                        <span className="text-ink-muted">by </span>
                        <span className="text-cyan-neon font-semibold">{product.seller}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Star size={14} fill="#FFD60A" className="text-mango" strokeWidth={0} />
                        <span className="text-ink font-semibold">{product.rating}</span>
                        <span className="text-ink-dim text-xs">({product.reviews})</span>
                      </div>
                    </div>

                    {/* License toggle */}
                    <div className="mt-4">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2">
                        License Type
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setLicenseType('regular')}
                          className={`text-left p-3 rounded-lg border transition-all duration-200 ${
                            licenseType === 'regular'
                              ? 'bg-mango/10 border-mango'
                              : 'bg-bg-card border-bg-border hover:border-ink-dim'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-xs font-mono uppercase tracking-wider font-bold ${licenseType === 'regular' ? 'text-mango' : 'text-ink-muted'}`}>
                              Regular
                            </span>
                            {licenseType === 'regular' && (
                              <Check size={12} className="text-mango" strokeWidth={3} />
                            )}
                          </div>
                          <div className={`font-display font-bold text-lg ${licenseType === 'regular' ? 'text-ink' : 'text-ink-muted'}`}>
                            ₹{regularPrice}
                          </div>
                          <div className="text-[10px] text-ink-dim mt-1">For one project</div>
                        </button>
                        <button
                          onClick={() => setLicenseType('extended')}
                          className={`text-left p-3 rounded-lg border transition-all duration-200 ${
                            licenseType === 'extended'
                              ? 'bg-purple-neon/10 border-purple-neon'
                              : 'bg-bg-card border-bg-border hover:border-ink-dim'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-xs font-mono uppercase tracking-wider font-bold ${licenseType === 'extended' ? 'text-purple-neon' : 'text-ink-muted'}`}>
                              Extended
                            </span>
                            {licenseType === 'extended' && (
                              <Check size={12} className="text-purple-neon" strokeWidth={3} />
                            )}
                          </div>
                          <div className={`font-display font-bold text-lg ${licenseType === 'extended' ? 'text-ink' : 'text-ink-muted'}`}>
                            ₹{extendedPrice}
                          </div>
                          <div className="text-[10px] text-ink-dim mt-1">For commercial use</div>
                        </button>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="mt-4">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2">
                        Quantity
                      </div>
                      <div className="inline-flex items-center rounded-lg border border-bg-border bg-bg-card overflow-hidden">
                        <button
                          onClick={() => setQty((q) => Math.max(1, q - 1))}
                          className="w-10 h-10 flex items-center justify-center text-ink-muted hover:text-cyan-neon transition-colors"
                          aria-label="Decrease"
                        >
                          −
                        </button>
                        <div className="w-12 text-center font-display font-bold text-ink">{qty}</div>
                        <button
                          onClick={() => setQty((q) => q + 1)}
                          className="w-10 h-10 flex items-center justify-center text-ink-muted hover:text-cyan-neon transition-colors"
                          aria-label="Increase"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="mt-5 p-4 rounded-lg bg-bg-card border border-bg-border">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-ink-muted">Subtotal</span>
                        <span className="text-ink">₹{currentPrice * qty}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm mt-1">
                        <span className="text-ink-muted">GST (18%)</span>
                        <span className="text-ink">₹{Math.round(currentPrice * qty * 0.18)}</span>
                      </div>
                      <div className="border-t border-bg-border mt-3 pt-3 flex items-center justify-between">
                        <span className="text-ink font-display font-bold">Total</span>
                        <span className="font-display font-bold text-2xl text-mango">
                          ₹{currentPrice * qty + Math.round(currentPrice * qty * 0.18)}
                        </span>
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="mt-5 space-y-2.5">
                      <button
                        onClick={handleAddToCart}
                        className="w-full relative inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold text-sm transition-all duration-300 overflow-hidden"
                        style={{
                          background: justAdded
                            ? 'linear-gradient(135deg, #00E676, #00C853)'
                            : 'linear-gradient(135deg, #FFD60A, #F2B807)',
                          color: justAdded ? 'white' : '#07070C',
                          boxShadow: justAdded
                            ? '0 0 24px rgba(0, 230, 118, 0.5)'
                            : '0 0 0 0 rgba(255, 214, 10, 0)',
                        }}
                        onMouseEnter={(e) => {
                          if (justAdded) return
                          e.currentTarget.style.boxShadow = '0 0 24px rgba(255, 214, 10, 0.5)'
                        }}
                        onMouseLeave={(e) => {
                          if (justAdded) return
                          e.currentTarget.style.boxShadow = '0 0 0 0 rgba(255, 214, 10, 0)'
                        }}
                      >
                        {justAdded ? (
                          <>
                            <Check size={16} strokeWidth={3} />
                            Added to Cart!
                          </>
                        ) : (
                          <>
                            <ShoppingCart size={16} strokeWidth={2.5} />
                            Add to Cart
                          </>
                        )}
                      </button>

                      <button
                        onClick={handleBuyNow}
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold text-sm border-2 transition-all duration-200"
                        style={{
                          borderColor: '#00F0FF',
                          color: '#00F0FF',
                          background: 'transparent',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(0, 240, 255, 0.1)'
                          e.currentTarget.style.boxShadow = '0 0 24px rgba(0, 240, 255, 0.3)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'transparent'
                          e.currentTarget.style.boxShadow = 'none'
                        }}
                      >
                        <Zap size={16} strokeWidth={2.5} />
                        Buy Now
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => {
                            const newState = !wishlisted
                            setWishlisted(newState)
                            if (newState) {
                              toast.success('Saved to wishlist', product.title, { duration: 2000 })
                            }
                          }}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-bg-border text-xs font-display font-semibold text-ink-muted hover:text-mango hover:border-mango/50 transition-all duration-200"
                        >
                          <Heart
                            size={14}
                            strokeWidth={2.5}
                            fill={wishlisted ? '#FFD60A' : 'transparent'}
                            className={wishlisted ? 'text-mango' : ''}
                          />
                          Wishlist
                        </button>
                        <button
                          onClick={() => {
                            navigator.clipboard?.writeText(window.location.href)
                            toast.info('Link copied!', 'Share with anyone', { duration: 2000 })
                          }}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-bg-border text-xs font-display font-semibold text-ink-muted hover:text-cyan-neon hover:border-cyan-neon/50 transition-all duration-200">
                          <Share2 size={14} strokeWidth={2.5} />
                          Share
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trust card */}
                <div
                  className="rounded-2xl p-5 space-y-3"
                  style={{
                    background: 'rgba(19, 19, 31, 0.6)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(35, 35, 58, 1)',
                  }}
                >
                  <TrustItem icon={Download} text="Instant download after payment" color="#00F0FF" />
                  <TrustItem icon={Shield} text="100% secure checkout" color="#FFD60A" />
                  <TrustItem icon={RefreshCw} text="Free lifetime updates" color="#B026FF" />
                  <TrustItem icon={Headphones} text="24/7 customer support" color="#00F0FF" />
                  <TrustItem icon={Award} text="Quality-checked by MangoBite" color="#FFD60A" />
                </div>

                {/* Tags */}
                <div
                  className="rounded-2xl p-5"
                  style={{
                    background: 'rgba(19, 19, 31, 0.6)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(35, 35, 58, 1)',
                  }}
                >
                  <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-3">
                    Tags
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {product.tags.map((tag) => (
                      <Link
                        key={tag}
                        to={`/category/all`}
                        className="text-[11px] font-mono font-semibold px-2.5 py-1.5 rounded-full bg-bg-card border border-bg-border text-ink-muted hover:border-cyan-neon/40 hover:text-cyan-neon transition-all duration-200"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Related products */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
            <div>
              <Badge variant="purple" icon={Sparkles}>You Might Also Like</Badge>
              <h2 className="font-display font-bold text-2xl md:text-4xl text-ink mt-3">
                Related <span className="text-gradient-mango">products</span>
              </h2>
            </div>
            <Link
              to="/category/all"
              className="text-sm font-display font-semibold text-cyan-neon flex items-center gap-2 hover:gap-3 transition-all duration-200"
            >
              View More
              <ChevronRight size={16} strokeWidth={2.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}

function TrustItem({ icon: Icon, text, color }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{
          background: `${color}15`,
          border: `1px solid ${color}40`,
        }}
      >
        <Icon size={14} style={{ color }} strokeWidth={2} />
      </div>
      <span className="text-ink-muted">{text}</span>
    </div>
  )
}

function DescriptionTab({ product }) {
  return (
    <div className="prose prose-invert max-w-none space-y-4">
      <h3 className="font-display font-bold text-2xl text-ink">About this product</h3>
      <p className="text-ink-muted leading-relaxed">
        <span className="text-ink font-semibold">{product.title}</span> is a production-ready
        digital asset crafted by <span className="text-cyan-neon">{product.seller}</span>.
        Built with industry-best practices and a developer-first approach, it ships with everything
        you need to start shipping faster — from clean, semantic code to a beautifully designed UI.
      </p>
      <p className="text-ink-muted leading-relaxed">
        Whether you're building a side project or shipping for an enterprise client, this template
        has been battle-tested across hundreds of real-world deployments. Every component is
        accessible, responsive, and built to scale.
      </p>
      <p className="text-ink-muted leading-relaxed">
        You'll get a complete codebase with documentation, example pages, and starter templates.
        The author actively maintains this asset and ships regular updates with new components,
        bug fixes, and improvements based on community feedback.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 not-prose">
        <DescStat label="Sales" value={product.sales.toLocaleString()} color="#FFD60A" />
        <DescStat label="Last Updated" value="3 days ago" color="#00F0FF" />
        <DescStat label="Files Included" value="142 files" color="#B026FF" />
      </div>
    </div>
  )
}

function DescStat({ label, value, color }) {
  return (
    <div
      className="rounded-xl p-4"
      style={{
        background: 'rgba(19, 19, 31, 0.6)',
        border: `1px solid ${color}30`,
      }}
    >
      <div className="text-[10px] font-mono uppercase tracking-widest" style={{ color }}>
        {label}
      </div>
      <div className="font-display font-bold text-xl text-ink mt-1">{value}</div>
    </div>
  )
}

function FeaturesTab() {
  return (
    <div>
      <h3 className="font-display font-bold text-2xl text-ink mb-6">What's included</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {dummyFeatures.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            className="flex items-start gap-3 p-3 rounded-lg bg-bg-card border border-bg-border"
          >
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{
                background: 'rgba(0, 240, 255, 0.15)',
                border: '1px solid rgba(0, 240, 255, 0.4)',
              }}
            >
              <Check size={12} className="text-cyan-neon" strokeWidth={3} />
            </div>
            <span className="text-sm text-ink leading-snug">{feature}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function ReviewsTab({ product }) {
  const ratingBreakdown = [
    { stars: 5, percent: 78 },
    { stars: 4, percent: 16 },
    { stars: 3, percent: 4 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 1 },
  ]

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 mb-8 pb-8 border-b border-bg-border">
        {/* Rating summary */}
        <div className="text-center md:text-left">
          <div className="font-display font-bold text-6xl text-gradient-mango leading-none">
            {product.rating}
          </div>
          <div className="flex items-center gap-1 justify-center md:justify-start mt-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={16} fill="#FFD60A" className="text-mango" strokeWidth={0} />
            ))}
          </div>
          <div className="text-sm text-ink-muted mt-2">
            Based on {product.reviews} reviews
          </div>
        </div>

        {/* Breakdown */}
        <div className="space-y-2">
          {ratingBreakdown.map((row) => (
            <div key={row.stars} className="flex items-center gap-3 text-sm">
              <span className="text-ink-muted w-8 font-mono">{row.stars}★</span>
              <div className="flex-1 h-2 rounded-full bg-bg-card overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${row.percent}%` }}
                  transition={{ duration: 0.8, delay: 0.1 * (5 - row.stars) }}
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #FFD60A, #F2B807)',
                  }}
                />
              </div>
              <span className="text-ink-muted w-10 text-right text-xs font-mono">{row.percent}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews list */}
      <div className="space-y-4">
        {dummyReviews.map((review, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className="p-5 rounded-xl bg-bg-card border border-bg-border"
          >
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-bg-base flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
                }}
              >
                {review.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <div className="font-display font-bold text-ink">{review.name}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={11}
                            fill={s <= review.rating ? '#FFD60A' : '#23233A'}
                            strokeWidth={0}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">
                        {review.date}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed mt-3">{review.comment}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function SupportTab() {
  return (
    <div>
      <h3 className="font-display font-bold text-2xl text-ink mb-6">Support & documentation</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-xl bg-bg-card border border-bg-border">
          <FileText className="text-cyan-neon mb-3" size={20} />
          <h4 className="font-display font-bold text-lg text-ink">Documentation</h4>
          <p className="text-sm text-ink-muted mt-1.5">
            Comprehensive docs covering setup, customization, and deployment.
          </p>
        </div>
        <div className="p-5 rounded-xl bg-bg-card border border-bg-border">
          <Headphones className="text-mango mb-3" size={20} />
          <h4 className="font-display font-bold text-lg text-ink">24/7 Email Support</h4>
          <p className="text-sm text-ink-muted mt-1.5">
            Direct line to the author. Average response time: under 4 hours.
          </p>
        </div>
        <div className="p-5 rounded-xl bg-bg-card border border-bg-border">
          <Code className="text-purple-neon mb-3" size={20} />
          <h4 className="font-display font-bold text-lg text-ink">Code Examples</h4>
          <p className="text-sm text-ink-muted mt-1.5">
            Sample integrations, snippets, and starter projects included.
          </p>
        </div>
        <div className="p-5 rounded-xl bg-bg-card border border-bg-border">
          <RefreshCw className="text-cyan-neon mb-3" size={20} />
          <h4 className="font-display font-bold text-lg text-ink">Free Updates</h4>
          <p className="text-sm text-ink-muted mt-1.5">
            Receive all future updates and new features at no extra cost.
          </p>
        </div>
      </div>

      <div
        className="mt-6 p-5 rounded-xl flex items-start gap-4"
        style={{
          background: 'rgba(0, 240, 255, 0.05)',
          border: '1px solid rgba(0, 240, 255, 0.3)',
        }}
      >
        <Clock className="text-cyan-neon flex-shrink-0 mt-0.5" size={20} />
        <div>
          <div className="font-display font-bold text-ink">Need help right now?</div>
          <p className="text-sm text-ink-muted mt-1">
            Reach out at hr@mangobite.com or call +91 98765 43210 — our support team is online round the clock.
          </p>
        </div>
      </div>
    </div>
  )
}
