import { useState, useEffect, useRef, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, ArrowRight, TrendingUp, Sparkles, Hash, ShoppingBag } from 'lucide-react'
import { generateProducts } from '../../data/products'

// Build a search index from products + categories + static routes
const QUICK_LINKS = [
  { type: 'page', label: 'Browse All Products', href: '/category/all', icon: ShoppingBag },
  { type: 'page', label: 'Trending Now', href: '/category/trending', icon: TrendingUp },
  { type: 'page', label: 'New Arrivals', href: '/category/new', icon: Sparkles },
  { type: 'page', label: 'Bestsellers', href: '/category/bestsellers', icon: TrendingUp },
  { type: 'page', label: 'Contact Us', href: '/contact', icon: Hash },
  { type: 'page', label: 'My Cart', href: '/cart', icon: ShoppingBag },
]

const POPULAR_TAGS = [
  'React', 'Tailwind', 'Dashboard', 'Mobile App', 'E-Commerce', 'Landing Page',
  'Admin Panel', 'WordPress', 'Next.js', 'AI', 'Crypto', 'NFT',
]

export default function SearchModal({ isOpen, onClose }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)

  // Build product index once
  const products = useMemo(() => generateProducts('search-index', 50), [])

  // Filter results based on query
  const results = useMemo(() => {
    if (!query.trim()) return { products: [], pages: QUICK_LINKS }

    const q = query.toLowerCase().trim()
    const matchedProducts = products
      .filter((p) =>
        p.title.toLowerCase().includes(q) ||
        p.seller.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 8)

    const matchedPages = QUICK_LINKS.filter((l) => l.label.toLowerCase().includes(q))

    return { products: matchedProducts, pages: matchedPages }
  }, [query, products])

  const totalResults = results.products.length + results.pages.length

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      setQuery('')
      setSelectedIndex(0)
    } else {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  // Reset selection when results change
  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((i) => Math.min(i + 1, totalResults - 1))
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((i) => Math.max(i - 1, 0))
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        const allItems = [
          ...results.pages.map((p) => ({ href: p.href })),
          ...results.products.map((p) => ({ href: `/product/${p.id}` })),
        ]
        const item = allItems[selectedIndex]
        if (item) {
          navigate(item.href)
          onClose()
        } else if (query.trim()) {
          // Fallback: go to all products with query (could be a search results page in future)
          navigate('/category/all')
          onClose()
        }
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, selectedIndex, totalResults, results, navigate, onClose, query])

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[100]"
            style={{
              background: 'rgba(7, 7, 12, 0.85)',
              backdropFilter: 'blur(12px)',
            }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.96 }}
            transition={{ type: 'spring', damping: 20, stiffness: 280 }}
            className="fixed top-[12vh] left-1/2 -translate-x-1/2 z-[101] w-[92vw] max-w-2xl"
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(14, 14, 24, 0.98)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(0, 240, 255, 0.3)',
                boxShadow: '0 20px 80px rgba(0,0,0,0.6), 0 0 60px rgba(0, 240, 255, 0.15)',
              }}
            >
              {/* Top accent strip */}
              <div
                className="h-0.5"
                style={{
                  background: 'linear-gradient(90deg, #00F0FF, #FFD60A, #B026FF)',
                }}
              />

              {/* Search input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-bg-border">
                <Search size={18} className="text-cyan-neon flex-shrink-0" strokeWidth={2.5} />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, sellers, categories..."
                  className="flex-1 bg-transparent outline-none text-ink placeholder:text-ink-dim font-display text-base"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="text-ink-muted hover:text-ink transition-colors"
                    aria-label="Clear"
                  >
                    <X size={16} strokeWidth={2.5} />
                  </button>
                )}
                <kbd className="hidden sm:inline-block text-[10px] font-mono text-ink-dim px-2 py-1 rounded border border-bg-border">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-[60vh] overflow-y-auto">
                {/* No query state */}
                {!query.trim() && (
                  <div>
                    {/* Quick links */}
                    <ResultSection title="Quick Links">
                      {QUICK_LINKS.map((link, idx) => (
                        <ResultRow
                          key={link.href}
                          icon={link.icon}
                          label={link.label}
                          href={link.href}
                          isSelected={selectedIndex === idx}
                          onClick={onClose}
                          accentColor="#00F0FF"
                        />
                      ))}
                    </ResultSection>

                    {/* Popular tags */}
                    <ResultSection title="Popular Tags" border>
                      <div className="px-5 py-3 flex flex-wrap gap-2">
                        {POPULAR_TAGS.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => setQuery(tag)}
                            className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-1.5 rounded-full bg-bg-card border border-bg-border text-ink-muted hover:border-mango/50 hover:text-mango transition-all duration-200"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </ResultSection>
                  </div>
                )}

                {/* Query results */}
                {query.trim() && (
                  <div>
                    {results.pages.length > 0 && (
                      <ResultSection title="Pages">
                        {results.pages.map((page, idx) => (
                          <ResultRow
                            key={page.href}
                            icon={page.icon}
                            label={page.label}
                            href={page.href}
                            isSelected={selectedIndex === idx}
                            onClick={onClose}
                            accentColor="#00F0FF"
                          />
                        ))}
                      </ResultSection>
                    )}

                    {results.products.length > 0 && (
                      <ResultSection title={`Products · ${results.products.length}`} border={results.pages.length > 0}>
                        {results.products.map((product, idx) => (
                          <ProductResultRow
                            key={product.id}
                            product={product}
                            isSelected={selectedIndex === idx + results.pages.length}
                            onClick={onClose}
                          />
                        ))}
                      </ResultSection>
                    )}

                    {totalResults === 0 && (
                      <div className="px-5 py-12 text-center">
                        <div
                          className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4"
                          style={{
                            background: 'rgba(255, 214, 10, 0.1)',
                            border: '1px solid rgba(255, 214, 10, 0.3)',
                          }}
                        >
                          <Search size={20} className="text-mango" />
                        </div>
                        <div className="font-display font-bold text-ink">
                          No results for "{query}"
                        </div>
                        <p className="text-sm text-ink-muted mt-1.5">
                          Try a different keyword or browse categories
                        </p>
                        <Link
                          to="/category/all"
                          onClick={onClose}
                          className="inline-flex items-center gap-2 mt-5 text-xs font-display font-bold text-mango hover:gap-3 transition-all duration-200"
                        >
                          Browse all products
                          <ArrowRight size={12} strokeWidth={2.5} />
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Footer hints */}
              <div className="flex items-center justify-between px-5 py-3 border-t border-bg-border text-[10px] font-mono uppercase tracking-widest text-ink-dim">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5">
                    <kbd className="px-1.5 py-0.5 rounded border border-bg-border text-ink-muted">↑↓</kbd>
                    Navigate
                  </span>
                  <span className="flex items-center gap-1.5">
                    <kbd className="px-1.5 py-0.5 rounded border border-bg-border text-ink-muted">↵</kbd>
                    Open
                  </span>
                </div>
                <span className="hidden sm:flex items-center gap-1.5">
                  Powered by
                  <span className="text-mango font-bold">MangoBite Search</span>
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function ResultSection({ title, children, border }) {
  return (
    <div className={border ? 'border-t border-bg-border' : ''}>
      <div className="px-5 pt-4 pb-2 text-[10px] font-mono uppercase tracking-widest text-ink-dim">
        {title}
      </div>
      <div className="pb-2">{children}</div>
    </div>
  )
}

function ResultRow({ icon: Icon, label, href, isSelected, onClick, accentColor }) {
  return (
    <Link
      to={href}
      onClick={onClick}
      className="flex items-center gap-3 px-5 py-2.5 mx-2 rounded-lg transition-all duration-150"
      style={{
        background: isSelected ? 'rgba(0, 240, 255, 0.1)' : 'transparent',
      }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{
          background: `${accentColor}15`,
          border: `1px solid ${accentColor}30`,
        }}
      >
        <Icon size={13} style={{ color: accentColor }} strokeWidth={2} />
      </div>
      <span className="flex-1 font-display font-semibold text-sm text-ink">{label}</span>
      {isSelected && (
        <ArrowRight size={14} className="text-cyan-neon" strokeWidth={2.5} />
      )}
    </Link>
  )
}

function ProductResultRow({ product, isSelected, onClick }) {
  return (
    <Link
      to={`/product/${product.id}`}
      onClick={onClick}
      className="flex items-center gap-3 px-5 py-2.5 mx-2 rounded-lg transition-all duration-150"
      style={{
        background: isSelected ? 'rgba(255, 214, 10, 0.08)' : 'transparent',
      }}
    >
      <div
        className="w-10 h-10 rounded-lg flex-shrink-0 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${product.theme.from}, ${product.theme.to})`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-white/80 text-[9px] font-mono font-bold uppercase">
          MB
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-display font-semibold text-sm text-ink truncate">
          {product.title}
        </div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-0.5">
          by {product.seller}
        </div>
      </div>
      <div className="font-display font-bold text-mango text-sm flex-shrink-0">
        ₹{product.price}
      </div>
      {isSelected && (
        <ArrowRight size={14} className="text-mango" strokeWidth={2.5} />
      )}
    </Link>
  )
}
