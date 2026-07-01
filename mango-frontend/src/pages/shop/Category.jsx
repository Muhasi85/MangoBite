import { useState, useMemo, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight, Home as HomeIcon, Filter, Grid3x3, List, ChevronDown,
  Star, X, SlidersHorizontal, ChevronLeft, ChevronRight as ChevronRightIcon, Search
} from 'lucide-react'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/layout/Footer'
import Badge from '../../components/ui/Badge'
import GlowOrb from '../../components/effects/GlowOrb'
import ProductCard from '../../components/product/ProductCard'
import { generateProducts, categoryTitles, categoryDescriptions, biteListingProfiles, customProducts } from '../../data/products'

const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'sales', label: 'Best Selling' },
]

// Default filter options for digital-asset categories (Software, Apps, Hot Deals etc).
// Bite Listing categories override these via biteListingProfiles below.
const defaultTags = ['React', 'Tailwind', 'Node.js', 'TypeScript', 'Next.js', 'Vue', 'MongoDB', 'Firebase', 'Stripe', 'GraphQL']
const defaultTypes = ['Templates', 'Plugins', 'Scripts', 'Components', 'Themes', 'Bundles']

export default function Category() {
  const { slug } = useParams()
  const title = categoryTitles[slug] || (slug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')) || 'Category'
  const customDesc = categoryDescriptions[slug]
  const defaultDesc = `Browse our curated collection of ${title.toLowerCase()} from top creators. Filter by price, rating, or technology stack to find your perfect match.`
  const description = customDesc || defaultDesc

  // Special slugs use a different breadcrumb middle label
  const breadcrumbMiddle = ['all', 'trending', 'new', 'bestsellers', 'sellers'].includes(slug)
    ? 'Browse'
    : 'Category'

  const [view, setView] = useState('grid')
  const [sortBy, setSortBy] = useState('popular')
  const [sortOpen, setSortOpen] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false) // mobile
  const [page, setPage] = useState(1)

  // Filters
  const [minRating, setMinRating] = useState(0)
  const [selectedTags, setSelectedTags] = useState([])
  const [selectedTypes, setSelectedTypes] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  const perPage = 12
  const allProducts = useMemo(() => generateProducts(slug || 'all', 48), [slug])

  // Compute dynamic max price from actual products, rounded up to a nice number.
  // This lets the price filter scale with the category (digital assets ~₹200,
  // Bite Listing items up to ₹25,000+) without showing "0 products".
  const maxPrice = useMemo(() => {
    if (allProducts.length === 0) return 200
    const realMax = Math.max(...allProducts.map((p) => p.price))
    // Round up to nearest tier: 200, 500, 1000, 2000, 5000, 10000, 25000, 50000
    const tiers = [200, 500, 1000, 2000, 5000, 10000, 25000, 50000, 100000]
    return tiers.find((t) => t >= realMax) || Math.ceil(realMax / 1000) * 1000
  }, [allProducts])

  // Derive filter UI options:
  //  1. Bite Listing categories → use their profile (fruits, drug, toys, etc.)
  //  2. Custom-products categories → derive types/tags from the actual products
  //  3. Everything else → default digital-asset filters
  const profile = biteListingProfiles[slug]
  const hasCustom = !!customProducts[slug]

  const allTypes = useMemo(() => {
    if (profile) return profile.type
    if (hasCustom) {
      // Unique productTypes from actual products
      const set = new Set(allProducts.map((p) => p.productType).filter(Boolean))
      return Array.from(set)
    }
    return defaultTypes
  }, [profile, hasCustom, allProducts])

  const allTags = useMemo(() => {
    if (profile) return profile.tags
    if (hasCustom) {
      // Unique tags from actual products
      const set = new Set(allProducts.flatMap((p) => p.tags || []))
      return Array.from(set)
    }
    return defaultTags
  }, [profile, hasCustom, allProducts])

  // Section labels — Bite Listing + custom-products both use real-world wording
  const useRealWorldLabels = profile || hasCustom
  const typeLabel = useRealWorldLabels ? 'Product Type' : 'Type'
  const tagLabel = useRealWorldLabels ? 'Features' : 'Tech Stack'

  // Price range starts at full range; resets when slug changes via effect below
  const [priceRange, setPriceRange] = useState([0, maxPrice])

  // Reset page on filter change
  useEffect(() => {
    setPage(1)
  }, [priceRange, minRating, selectedTags, selectedTypes, searchQuery, sortBy])

  // Reset filters when slug changes — use computed maxPrice as ceiling
  useEffect(() => {
    setPriceRange([0, maxPrice])
    setMinRating(0)
    setSelectedTags([])
    setSelectedTypes([])
    setSearchQuery('')
    setPage(1)
  }, [slug, maxPrice])

  // Apply filters + sort
  const filteredProducts = useMemo(() => {
    let result = [...allProducts]
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])
    if (minRating > 0) result = result.filter((p) => parseFloat(p.rating) >= minRating)
    if (selectedTags.length > 0) {
      result = result.filter((p) => p.tags.some((t) => selectedTags.includes(t)))
    }
    if (selectedTypes.length > 0) {
      // For Bite Listing products we stored productType; for legacy products this is undefined,
      // so we fall back to substring match against title for backwards compatibility.
      result = result.filter((p) => {
        if (p.productType) return selectedTypes.includes(p.productType)
        return selectedTypes.some((t) => p.title?.includes(t))
      })
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter((p) => p.title.toLowerCase().includes(q) || p.seller.toLowerCase().includes(q))
    }

    switch (sortBy) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break
      case 'price-high': result.sort((a, b) => b.price - a.price); break
      case 'rating': result.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating)); break
      case 'sales': result.sort((a, b) => b.sales - a.sales); break
      case 'newest': result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break
      default: break
    }
    return result
  }, [allProducts, priceRange, minRating, selectedTags, selectedTypes, searchQuery, sortBy])

  const totalPages = Math.ceil(filteredProducts.length / perPage)
  const paginatedProducts = filteredProducts.slice((page - 1) * perPage, page * perPage)

  const toggleTag = (tag) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const toggleType = (type) => {
    setSelectedTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  const clearFilters = () => {
    setPriceRange([0, maxPrice])
    setMinRating(0)
    setSelectedTags([])
    setSelectedTypes([])
    setSearchQuery('')
  }

  const activeFiltersCount =
    (priceRange[0] !== 0 || priceRange[1] !== maxPrice ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    selectedTags.length +
    selectedTypes.length +
    (searchQuery ? 1 : 0)

  return (
    <div className="min-h-screen bg-bg-base relative overflow-hidden">
      <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none" />
      <GlowOrb color="cyan" size={500} style={{ top: '10%', left: '-100px' }} />
      <GlowOrb color="purple" size={400} style={{ top: '40%', right: '-100px', animationDelay: '2s' }} />

      <div className="relative z-10">
        <Navbar />

        {/* Page header */}
        <section className="max-w-7xl mx-auto px-6 pt-10 pb-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-ink-muted">
            <Link to="/" className="flex items-center gap-1 hover:text-cyan-neon transition-colors">
              <HomeIcon size={12} />
              Home
            </Link>
            <ChevronRight size={12} className="text-ink-dim" />
            <span className="text-ink-dim">{breadcrumbMiddle}</span>
            <ChevronRight size={12} className="text-ink-dim" />
            <span className="text-cyan-neon">{title}</span>
          </nav>

          {/* Title */}
          <div className="mt-6 flex items-end justify-between flex-wrap gap-4">
            <div>
              <Badge variant="cyan">{filteredProducts.length} products available</Badge>
              <h1 className="font-display font-bold text-4xl md:text-6xl text-gradient-mango leading-tight mt-4">
                {title}
              </h1>
              <p className="text-ink-muted mt-3 max-w-xl">
                {description}
              </p>
            </div>
          </div>
        </section>

        {/* Main content */}
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
            {/* FILTERS SIDEBAR */}
            <aside className="hidden lg:block">
              <FilterSidebar
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                maxPrice={maxPrice}
                minRating={minRating}
                setMinRating={setMinRating}
                selectedTags={selectedTags}
                toggleTag={toggleTag}
                selectedTypes={selectedTypes}
                toggleType={toggleType}
                allTypes={allTypes}
                allTags={allTags}
                typeLabel={typeLabel}
                tagLabel={tagLabel}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                clearFilters={clearFilters}
                activeFiltersCount={activeFiltersCount}
              />
            </aside>

            {/* MAIN COLUMN */}
            <main>
              {/* Toolbar */}
              <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
                <button
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-bg-card border border-bg-border text-sm font-display font-semibold text-ink"
                >
                  <SlidersHorizontal size={14} />
                  Filters
                  {activeFiltersCount > 0 && (
                    <span className="w-5 h-5 rounded-full bg-mango text-bg-base text-[10px] font-bold flex items-center justify-center">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>

                <div className="text-xs font-mono text-ink-muted">
                  Showing <span className="text-ink">{paginatedProducts.length}</span> of{' '}
                  <span className="text-cyan-neon">{filteredProducts.length}</span>
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  {/* Sort dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setSortOpen(!sortOpen)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-bg-card border border-bg-border text-sm font-display font-semibold text-ink hover:border-cyan-neon/50 transition-colors duration-200"
                    >
                      Sort: {sortOptions.find((o) => o.value === sortBy)?.label}
                      <ChevronDown
                        size={14}
                        strokeWidth={2.5}
                        className="transition-transform duration-200"
                        style={{ transform: sortOpen ? 'rotate(180deg)' : 'rotate(0)' }}
                      />
                    </button>
                    <AnimatePresence>
                      {sortOpen && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setSortOpen(false)} />
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 top-full mt-2 z-50 w-56 rounded-xl overflow-hidden"
                            style={{
                              background: 'rgba(14, 14, 24, 0.95)',
                              backdropFilter: 'blur(20px)',
                              border: '1px solid rgba(0, 240, 255, 0.3)',
                              boxShadow: '0 12px 40px rgba(0,0,0,0.5), 0 0 24px rgba(0, 240, 255, 0.3)',
                            }}
                          >
                            {sortOptions.map((opt) => (
                              <button
                                key={opt.value}
                                onClick={() => { setSortBy(opt.value); setSortOpen(false) }}
                                className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors duration-150 ${
                                  sortBy === opt.value ? 'text-cyan-neon bg-cyan-neon/5' : 'text-ink hover:bg-bg-elevated'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* View toggle */}
                  <div className="inline-flex rounded-lg bg-bg-card border border-bg-border p-1">
                    <button
                      onClick={() => setView('grid')}
                      className={`w-9 h-9 rounded-md flex items-center justify-center transition-all duration-200 ${
                        view === 'grid' ? 'bg-cyan-neon/10 text-cyan-neon' : 'text-ink-muted'
                      }`}
                      aria-label="Grid view"
                    >
                      <Grid3x3 size={15} strokeWidth={2.5} />
                    </button>
                    <button
                      onClick={() => setView('list')}
                      className={`w-9 h-9 rounded-md flex items-center justify-center transition-all duration-200 ${
                        view === 'list' ? 'bg-cyan-neon/10 text-cyan-neon' : 'text-ink-muted'
                      }`}
                      aria-label="List view"
                    >
                      <List size={15} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active filter chips */}
              {activeFiltersCount > 0 && (
                <div className="flex items-center flex-wrap gap-2 mb-6 p-3 rounded-lg bg-bg-card border border-bg-border">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">Active:</span>
                  {searchQuery && (
                    <FilterChip label={`"${searchQuery}"`} onRemove={() => setSearchQuery('')} />
                  )}
                  {(priceRange[0] !== 0 || priceRange[1] !== maxPrice) && (
                    <FilterChip label={`₹${priceRange[0]} - ₹${priceRange[1]}`} onRemove={() => setPriceRange([0, maxPrice])} />
                  )}
                  {minRating > 0 && (
                    <FilterChip label={`${minRating}+ stars`} onRemove={() => setMinRating(0)} />
                  )}
                  {selectedTags.map((tag) => (
                    <FilterChip key={tag} label={tag} onRemove={() => toggleTag(tag)} />
                  ))}
                  <button
                    onClick={clearFilters}
                    className="ml-auto text-xs text-cyan-neon hover:underline font-semibold"
                  >
                    Clear all
                  </button>
                </div>
              )}

              {/* Products */}
              {paginatedProducts.length === 0 ? (
                <EmptyState onClear={clearFilters} />
              ) : view === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {paginatedProducts.map((p, idx) => (
                    <ProductCard key={p.id} product={p} index={idx} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {paginatedProducts.map((p, idx) => (
                    <ListItem key={p.id} product={p} index={idx} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <Pagination page={page} totalPages={totalPages} onChange={setPage} />
              )}
            </main>
          </div>
        </section>

        <Footer />

        {/* Mobile filter drawer */}
        <AnimatePresence>
          {filtersOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 z-[70] lg:hidden"
                onClick={() => setFiltersOpen(false)}
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.25 }}
                className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm z-[71] bg-bg-surface border-r border-bg-border overflow-y-auto lg:hidden"
              >
                <div className="sticky top-0 bg-bg-surface border-b border-bg-border p-4 flex items-center justify-between z-10">
                  <span className="font-display font-bold text-lg">Filters</span>
                  <button onClick={() => setFiltersOpen(false)} className="w-8 h-8 rounded-lg flex items-center justify-center bg-bg-card border border-bg-border">
                    <X size={16} />
                  </button>
                </div>
                <div className="p-4">
                  <FilterSidebar
                    priceRange={priceRange}
                    setPriceRange={setPriceRange}
                    maxPrice={maxPrice}
                    minRating={minRating}
                    setMinRating={setMinRating}
                    selectedTags={selectedTags}
                    toggleTag={toggleTag}
                    selectedTypes={selectedTypes}
                    toggleType={toggleType}
                    allTypes={allTypes}
                    allTags={allTags}
                    typeLabel={typeLabel}
                    tagLabel={tagLabel}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    clearFilters={clearFilters}
                    activeFiltersCount={activeFiltersCount}
                  />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function FilterSidebar({
  priceRange, setPriceRange, maxPrice, minRating, setMinRating,
  selectedTags, toggleTag, selectedTypes, toggleType,
  allTypes, allTags, typeLabel, tagLabel,
  searchQuery, setSearchQuery, clearFilters, activeFiltersCount,
}) {
  return (
    <div className="space-y-6 lg:sticky lg:top-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-cyan-neon" />
          <h3 className="font-display font-bold text-lg">Filters</h3>
        </div>
        {activeFiltersCount > 0 && (
          <button
            onClick={clearFilters}
            className="text-xs text-cyan-neon hover:underline font-semibold"
          >
            Reset
          </button>
        )}
      </div>

      {/* Search */}
      <div>
        <FilterLabel>Search</FilterLabel>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-dim" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-bg-card border border-bg-border rounded-lg pl-9 pr-3 py-2 text-sm text-ink placeholder:text-ink-dim outline-none focus:border-cyan-neon transition-colors duration-200"
          />
        </div>
      </div>

      {/* Price range */}
      <div>
        <FilterLabel>Price Range</FilterLabel>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink-muted">₹{priceRange[0]}</span>
            <span className="text-ink-muted">₹{priceRange[1]}</span>
          </div>
          <input
            type="range"
            min="0"
            max={maxPrice}
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full accent-cyan-neon"
          />
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
              className="w-full bg-bg-card border border-bg-border rounded px-2 py-1.5 text-xs outline-none focus:border-cyan-neon"
            />
            <span className="text-ink-dim">—</span>
            <input
              type="number"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 0])}
              className="w-full bg-bg-card border border-bg-border rounded px-2 py-1.5 text-xs outline-none focus:border-cyan-neon"
            />
          </div>
        </div>
      </div>

      {/* Rating */}
      <div>
        <FilterLabel>Minimum Rating</FilterLabel>
        <div className="space-y-1.5">
          {[4.5, 4, 3.5, 3, 0].map((rating) => (
            <button
              key={rating}
              onClick={() => setMinRating(rating)}
              className={`w-full flex items-center gap-2 p-2 rounded-lg text-left transition-all duration-200 ${
                minRating === rating ? 'bg-mango/10 border-mango/40' : 'bg-transparent border-transparent hover:bg-bg-card'
              } border`}
            >
              {rating === 0 ? (
                <span className="text-sm text-ink-muted">All ratings</span>
              ) : (
                <>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={12}
                        strokeWidth={0}
                        fill={i <= Math.floor(rating) ? '#FFD60A' : '#23233A'}
                      />
                    ))}
                  </div>
                  <span className={`text-xs font-semibold ${minRating === rating ? 'text-mango' : 'text-ink-muted'}`}>
                    {rating}+ & up
                  </span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Type */}
      <div>
        <FilterLabel>{typeLabel}</FilterLabel>
        <div className="space-y-1.5">
          {allTypes.map((type) => (
            <label
              key={type}
              className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-bg-card cursor-none transition-colors duration-200"
            >
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => toggleType(type)}
                className="w-4 h-4 accent-purple-neon"
              />
              <span className="text-sm text-ink">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Tech stack */}
      <div>
        <FilterLabel>{tagLabel}</FilterLabel>
        <div className="flex flex-wrap gap-1.5">
          {allTags.map((tag) => {
            const active = selectedTags.includes(tag)
            return (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`text-[11px] font-mono font-semibold px-2.5 py-1.5 rounded-full border transition-all duration-200 ${
                  active
                    ? 'bg-cyan-neon/15 border-cyan-neon text-cyan-neon'
                    : 'bg-bg-card border-bg-border text-ink-muted hover:border-cyan-neon/40'
                }`}
              >
                {tag}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function FilterLabel({ children }) {
  return (
    <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2.5">
      {children}
    </div>
  )
}

function FilterChip({ label, onRemove }) {
  return (
    <button
      onClick={onRemove}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-neon/10 border border-cyan-neon/30 text-xs text-cyan-neon font-semibold"
    >
      {label}
      <X size={11} strokeWidth={2.5} />
    </button>
  )
}

function ListItem({ product, index }) {
  const { theme } = product

  // Agency variant — minimal row: logo + title + arrow, navigates to product.link
  if (product.variant === 'agency') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.03 }}
      >
        <Link
          to={product.link || '#'}
          className="group flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-bg-card border border-bg-border transition-all duration-300 hover:border-cyan-neon/40"
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.3), 0 0 24px ${theme.from}40`
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          <div
            className="relative w-full sm:w-48 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center p-6"
            style={{ background: product.logoBg || '#FFFFFF' }}
          >
            {product.image ? (
              <img
                src={product.image}
                alt={product.title}
                className="max-w-full max-h-full object-contain"
                style={{ filter: `drop-shadow(0 4px 20px ${theme.from}30)` }}
              />
            ) : (
              <span className="font-display font-bold text-2xl text-white">{product.title}</span>
            )}
          </div>
          <div className="flex-1 flex items-center justify-between gap-4">
            <h3 className="font-display font-bold text-2xl text-ink group-hover:text-cyan-neon transition-colors">
              {product.title}
            </h3>
            <div
              className="flex items-center justify-center w-11 h-11 rounded-lg flex-shrink-0 transition-all duration-200"
              style={{
                background: `linear-gradient(135deg, ${theme.from}20, ${theme.to}20)`,
                border: `1px solid ${theme.from}40`,
              }}
            >
              <ChevronRight size={18} strokeWidth={2.5} className="text-ink" />
            </div>
          </div>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
    >
      <Link
        to={`/product/${product.id}`}
        className="group flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-bg-card border border-bg-border transition-all duration-300 hover:border-cyan-neon/40"
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.3), 0 0 24px ${theme.from}40`
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = 'none'
        }}
      >
        <div
          className="relative w-full sm:w-48 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white font-bold bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
              Product to be added
            </span>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {product.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded border border-bg-border text-ink-muted">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-display font-bold text-lg text-ink group-hover:text-cyan-neon transition-colors">
                {product.title}
              </h3>
              <div className="text-xs text-ink-muted mt-1">
                by <span className="text-ink">{product.seller}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="font-display font-bold text-2xl text-mango">₹{product.price}</div>
              {product.originalPrice && (
                <div className="text-xs text-ink-dim line-through">₹{product.originalPrice}</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 mt-3 text-xs">
            <div className="flex items-center gap-1">
              <Star size={12} fill="#FFD60A" className="text-mango" strokeWidth={0} />
              <span className="text-ink font-semibold">{product.rating}</span>
              <span className="text-ink-dim">({product.reviews})</span>
            </div>
            <div className="text-ink-dim">·</div>
            <div className="text-ink-muted">{product.sales} sales</div>
          </div>

          <p className="text-sm text-ink-muted mt-3 line-clamp-2">
            High-quality template ready to deploy. Built with modern stack, fully responsive,
            includes documentation and lifetime updates.
          </p>
        </div>
      </Link>
    </motion.div>
  )
}

function EmptyState({ onClear }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 rounded-2xl bg-bg-card border border-bg-border flex items-center justify-center mb-6">
        <Search size={28} className="text-ink-dim" />
      </div>
      <h3 className="font-display font-bold text-2xl text-ink">No products match your filters</h3>
      <p className="text-ink-muted mt-2 max-w-md">
        Try adjusting your filters or search terms. Or clear all filters to see everything.
      </p>
      <button
        onClick={onClear}
        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg font-display font-bold text-bg-base"
        style={{ background: 'linear-gradient(135deg, #FFD60A, #F2B807)' }}
      >
        Clear All Filters
      </button>
    </div>
  )
}

function Pagination({ page, totalPages, onChange }) {
  const pages = []
  for (let i = 1; i <= totalPages; i++) pages.push(i)

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="w-10 h-10 rounded-lg flex items-center justify-center bg-bg-card border border-bg-border text-ink-muted hover:text-cyan-neon hover:border-cyan-neon/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
      >
        <ChevronLeft size={16} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`min-w-[40px] h-10 rounded-lg flex items-center justify-center font-display font-bold text-sm transition-all duration-200 ${
            p === page
              ? 'bg-mango text-bg-base shadow-glow-mango'
              : 'bg-bg-card border border-bg-border text-ink-muted hover:text-cyan-neon hover:border-cyan-neon/50'
          }`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="w-10 h-10 rounded-lg flex items-center justify-center bg-bg-card border border-bg-border text-ink-muted hover:text-cyan-neon hover:border-cyan-neon/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
      >
        <ChevronRightIcon size={16} />
      </button>
    </div>
  )
}
