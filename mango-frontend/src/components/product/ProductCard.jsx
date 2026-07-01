import { motion } from 'framer-motion'
import { Star, ShoppingCart, Eye, Heart, Zap, Check, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

export default function ProductCard({ product, index = 0 }) {
  // AGENCY VARIANT — minimal card: logo + title + arrow.
  // No price, no rating, no tags, no "by Seller". Click navigates to product.link.
  if (product.variant === 'agency') {
    return <AgencyCard product={product} index={index} />
  }

  const { theme, isNew, isBestseller, isPremium, originalPrice } = product
  const discount = originalPrice ? Math.round(((originalPrice - product.price) / originalPrice) * 100) : 0
  const { addItem } = useCart()
  const toast = useToast()
  const [justAdded, setJustAdded] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, 1)
    setJustAdded(true)
    toast.cart('Added to cart!', `${product.title} · ₹${product.price}`, {
      thumbnail: product.theme,
      duration: 2800,
    })
    setTimeout(() => setJustAdded(false), 1500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="group relative"
    >
      <div
        className="relative rounded-2xl overflow-hidden bg-bg-card border border-bg-border transition-all duration-300 group-hover:border-cyan-neon/40"
        style={{
          boxShadow: '0 0 0 0 rgba(0,0,0,0)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.3), 0 0 24px ${theme.from}40`
          e.currentTarget.style.transform = 'translateY(-4px)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 0 0 0 rgba(0,0,0,0)'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
      >
        {/* Thumbnail — real image if provided, gradient placeholder otherwise */}
        <Link to={`/product/${product.id}`} className="block relative aspect-[4/3] overflow-hidden bg-white">
          {product.image ? (
            <>
              <img
                src={product.image}
                alt={product.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  // If image fails to load, fall back to gradient
                  e.currentTarget.style.display = 'none'
                }}
              />
              {/* Subtle dark overlay at bottom for badge readability */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, transparent 0%, transparent 60%, rgba(0,0,0,0.35) 100%)',
                }}
              />
            </>
          ) : (
            <>
              <div
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${theme.from} 0%, ${theme.to} 100%)`,
                }}
              />
              {/* Grid overlay on thumbnail */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px',
                }}
              />
              {/* Noise */}
              <div
                className="absolute inset-0 opacity-40 mix-blend-overlay"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* "Product to be added" text — only when no real image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center px-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-sm border border-white/20">
                    <Zap size={12} className="text-white" strokeWidth={2.5} />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white font-bold">
                      Product to be added
                    </span>
                  </div>
                  <div className="mt-3 text-white/90 font-display font-bold text-sm">
                    {product.title}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Top-left badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {isNew && (
              <span
                className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded"
                style={{
                  background: '#00F0FF',
                  color: '#07070C',
                  boxShadow: '0 0 12px rgba(0, 240, 255, 0.5)',
                }}
              >
                New
              </span>
            )}
            {isBestseller && (
              <span
                className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded"
                style={{
                  background: '#FFD60A',
                  color: '#07070C',
                  boxShadow: '0 0 12px rgba(255, 214, 10, 0.5)',
                }}
              >
                Bestseller
              </span>
            )}
            {isPremium && (
              <span
                className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded"
                style={{
                  background: '#B026FF',
                  color: 'white',
                  boxShadow: '0 0 12px rgba(176, 38, 255, 0.5)',
                }}
              >
                Premium
              </span>
            )}
          </div>

          {/* Discount badge top-right */}
          {discount > 0 && (
            <div
              className="absolute top-3 right-3 px-2 py-1 rounded font-bold text-[10px]"
              style={{
                background: 'rgba(255, 61, 113, 0.95)',
                color: 'white',
                boxShadow: '0 0 12px rgba(255, 61, 113, 0.5)',
              }}
            >
              -{discount}%
            </div>
          )}

          {/* Quick action buttons on hover */}
          <div className="absolute bottom-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <button
              className="w-8 h-8 rounded-lg flex items-center justify-center bg-black/60 backdrop-blur-sm border border-white/20 hover:bg-mango hover:border-mango transition-all duration-200"
              aria-label="Quick view"
              onClick={(e) => e.preventDefault()}
            >
              <Eye size={14} className="text-white" strokeWidth={2.5} />
            </button>
            <button
              className="w-8 h-8 rounded-lg flex items-center justify-center bg-black/60 backdrop-blur-sm border border-white/20 hover:bg-mango hover:border-mango transition-all duration-200"
              aria-label="Wishlist"
              onClick={(e) => e.preventDefault()}
            >
              <Heart size={14} className="text-white" strokeWidth={2.5} />
            </button>
          </div>
        </Link>

        {/* Card body */}
        <div className="p-4">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {product.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded border border-bg-border text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <Link to={`/product/${product.id}`}>
            <h3 className="font-display font-bold text-base text-ink leading-tight line-clamp-1 group-hover:text-cyan-neon transition-colors duration-200">
              {product.title}
            </h3>
          </Link>

          {/* Seller */}
          <div className="text-xs text-ink-muted mt-1">
            by <span className="text-ink">{product.seller}</span>
          </div>

          {/* Rating + sales */}
          <div className="flex items-center gap-3 mt-3 text-xs">
            <div className="flex items-center gap-1">
              <Star size={12} fill="#FFD60A" className="text-mango" strokeWidth={0} />
              <span className="text-ink font-semibold">{product.rating}</span>
              <span className="text-ink-dim">({product.reviews})</span>
            </div>
            <div className="text-ink-dim">·</div>
            <div className="text-ink-muted">{product.sales} sales</div>
          </div>

          {/* Footer: price + cart */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-bg-border">
            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-xl text-mango">
                ₹{product.price}
              </span>
              {originalPrice && (
                <span className="text-xs text-ink-dim line-through">
                  ₹{originalPrice}
                </span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-200"
              style={{
                background: justAdded
                  ? 'linear-gradient(135deg, #00E676, #00C853)'
                  : `linear-gradient(135deg, ${theme.from}20, ${theme.to}20)`,
                border: `1px solid ${justAdded ? '#00E676' : `${theme.from}40`}`,
              }}
              onMouseEnter={(e) => {
                if (justAdded) return
                e.currentTarget.style.background = `linear-gradient(135deg, ${theme.from}, ${theme.to})`
                e.currentTarget.style.boxShadow = `0 0 16px ${theme.from}60`
              }}
              onMouseLeave={(e) => {
                if (justAdded) return
                e.currentTarget.style.background = `linear-gradient(135deg, ${theme.from}20, ${theme.to}20)`
                e.currentTarget.style.boxShadow = 'none'
              }}
              aria-label="Add to cart"
            >
              {justAdded ? (
                <Check size={14} strokeWidth={3} className="text-white" />
              ) : (
                <ShoppingCart size={14} strokeWidth={2.5} className="text-ink" />
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ============================================================================
// AgencyCard — minimal variant used for hand-crafted agency listings
// (e.g. MSV Technology, Vibesys on the Digital Marketing category page).
// Renders: logo image + agency name + arrow button. No price, no add-to-cart.
// Clicking the card or arrow navigates to product.link (e.g. /agency/msv-technology).
// ============================================================================
function AgencyCard({ product, index = 0 }) {
  const { title, image, link, theme, logoBg } = product
  const destination = link || '#'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative h-full"
    >
      <Link to={destination} className="block h-full">
        <div
          className="relative rounded-2xl overflow-hidden bg-bg-card border border-bg-border transition-all duration-300 group-hover:border-cyan-neon/40 h-full flex flex-col"
          style={{ boxShadow: '0 0 0 0 rgba(0,0,0,0)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.3), 0 0 24px ${theme.from}40`
            e.currentTarget.style.transform = 'translateY(-4px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 0 0 0 rgba(0,0,0,0)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          {/* Logo area — defaults to white so transparent/white logos blend in cleanly;
              agencies whose logos have their own colored background (e.g. Zusa's dark navy)
              can opt-in via product.logoBg to make the container match the logo bg seamlessly. */}
          <div
            className="relative aspect-[4/3] overflow-hidden flex items-center justify-center p-8"
            style={{
              background: logoBg || '#FFFFFF',
            }}
          >
            {image ? (
              <img
                src={image}
                alt={title}
                loading="lazy"
                className="relative max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                style={{
                  filter: `drop-shadow(0 4px 20px ${theme.from}30)`,
                }}
              />
            ) : (
              // Fallback styled placeholder when logo file isn't yet uploaded
              <div
                className="relative w-full h-full flex items-center justify-center rounded-xl"
                style={{
                  background: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
                }}
              >
                <span
                  className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight"
                  style={{ textShadow: '0 2px 12px rgba(0,0,0,0.3)' }}
                >
                  {title}
                </span>
              </div>
            )}
          </div>

          {/* Body — agency name (sized larger than regular card title) + arrow CTA.
              flex-1 stretches body to fill remaining card height after logo area,
              so all sibling cards in a grid row end at the same point.
              items-center keeps title+arrow vertically balanced inside the body. */}
          <div className="p-5 flex items-center justify-between gap-3 flex-1">
            <h3 className="font-display font-bold text-xl md:text-2xl text-ink leading-tight group-hover:text-cyan-neon transition-colors duration-200 flex-1">
              {title}
            </h3>
            <button
              className="flex items-center justify-center w-11 h-11 rounded-lg flex-shrink-0 transition-all duration-200"
              style={{
                background: `linear-gradient(135deg, ${theme.from}20, ${theme.to}20)`,
                border: `1px solid ${theme.from}40`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `linear-gradient(135deg, ${theme.from}, ${theme.to})`
                e.currentTarget.style.boxShadow = `0 0 16px ${theme.from}60`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `linear-gradient(135deg, ${theme.from}20, ${theme.to}20)`
                e.currentTarget.style.boxShadow = 'none'
              }}
              aria-label={`View ${title}`}
            >
              <ArrowRight size={18} strokeWidth={2.5} className="text-ink group-hover:translate-x-0.5 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
