import { useState, useMemo } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, Package, TrendingUp, DollarSign, Users, Plus,
  Edit3, Eye, MoreVertical, ArrowUp, ArrowDown, ShoppingBag,
  Star, Calendar, Award, BarChart3, Download, Wallet, FileText
} from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/ui/Badge'
import AuthInput from '../../components/ui/AuthInput'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { generateProducts } from '../../data/products'

const sellerNav = [
  {
    items: [
      { label: 'Overview', icon: LayoutDashboard, href: '/seller/dashboard' },
    ],
  },
  {
    label: 'Catalog',
    items: [
      { label: 'My Products', icon: Package, href: '/seller/dashboard/products', badge: '12' },
      { label: 'Add Product', icon: Plus, href: '/seller/dashboard/new' },
    ],
  },
  {
    label: 'Business',
    items: [
      { label: 'Analytics', icon: BarChart3, href: '/seller/dashboard/analytics' },
      { label: 'Earnings', icon: Wallet, href: '/seller/dashboard/earnings' },
      { label: 'Customers', icon: Users, href: '/seller/dashboard/customers' },
    ],
  },
  {
    label: 'Settings',
    items: [
      { label: 'Store Profile', icon: FileText, href: '/seller/dashboard/profile' },
    ],
  },
]

export default function SellerDashboard() {
  return (
    <DashboardLayout nav={sellerNav} requiredRole="seller" brandColor="#B026FF">
      <Routes>
        <Route index element={<SellerOverview />} />
        <Route path="products" element={<SellerProducts />} />
        <Route path="new" element={<AddProduct />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="earnings" element={<Earnings />} />
        <Route path="customers" element={<ComingSoon title="Customers" />} />
        <Route path="profile" element={<ComingSoon title="Store Profile" />} />
      </Routes>
    </DashboardLayout>
  )
}

function PageHeader({ title, subtitle, badge, action }) {
  return (
    <div className="mb-8 flex items-end justify-between flex-wrap gap-4">
      <div>
        {badge && <Badge variant="purple">{badge}</Badge>}
        <h1 className="font-display font-bold text-3xl md:text-4xl text-gradient-mango leading-tight mt-3">
          {title}
        </h1>
        {subtitle && <p className="text-ink-muted mt-2">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

function SellerOverview() {
  const { user } = useAuth()
  const topProducts = useMemo(() => generateProducts('seller-top', 5), [])
  const recentOrders = useMemo(() => generateProducts('seller-recent', 4), [])

  return (
    <div>
      <PageHeader
        title={`${user?.company || 'Seller'} Dashboard`}
        subtitle={`Welcome back, ${user?.name?.split(' ')[0] || 'machi'}! Here's how your store is doing.`}
      />

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={DollarSign} label="Total Revenue" value="₹1,24,500" trend="+24% this month" trendUp color="#FFD60A" />
        <StatCard icon={ShoppingBag} label="Total Sales" value="847" trend="+12% this month" trendUp color="#00F0FF" />
        <StatCard icon={Package} label="Active Products" value="12" trend="+2 added" trendUp color="#B026FF" />
        <StatCard icon={Star} label="Avg Rating" value="4.8" trend="From 142 reviews" color="#00E676" />
      </div>

      {/* Sales chart + recent orders */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 mb-6">
        <Section title="Sales This Month" subtitle="Daily revenue over the last 30 days">
          <SalesChart />
        </Section>

        <Section title="Top Products" link={{ label: 'See All', href: '/seller/dashboard/products' }}>
          <div className="space-y-2.5">
            {topProducts.slice(0, 4).map((p, idx) => (
              <TopProductRow key={p.id} product={p} rank={idx + 1} sales={420 - idx * 60} />
            ))}
          </div>
        </Section>
      </div>

      {/* Recent orders */}
      <Section title="Recent Orders" link={{ label: 'View All', href: '/seller/dashboard/analytics' }}>
        <div className="space-y-2.5">
          {recentOrders.map((p, idx) => (
            <RecentOrderRow key={p.id} product={p} time={`${idx + 1}h ago`} />
          ))}
        </div>
      </Section>
    </div>
  )
}

function SellerProducts() {
  const products = useMemo(() => generateProducts('seller-products', 12), [])

  return (
    <div>
      <PageHeader
        title="My Products"
        subtitle="Manage your store catalog. Add, edit, or remove products."
        badge={`${products.length} active`}
        action={
          <Link
            to="/seller/dashboard/new"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-display font-bold text-sm transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #B026FF, #7A1FCC)', color: 'white' }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 24px rgba(176, 38, 255, 0.5)' }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none' }}
          >
            <Plus size={16} strokeWidth={2.5} />
            Add Product
          </Link>
        }
      />

      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(19, 19, 31, 0.85)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(35, 35, 58, 1)',
        }}
      >
        {/* Header row */}
        <div className="hidden md:grid grid-cols-[1fr_100px_120px_100px_80px] gap-4 px-5 py-3 border-b border-bg-border text-[10px] font-mono uppercase tracking-widest text-ink-dim">
          <div>Product</div>
          <div>Price</div>
          <div>Sales</div>
          <div>Revenue</div>
          <div className="text-right">Actions</div>
        </div>
        {products.map((p, idx) => {
          const sales = 50 + ((idx * 37) % 380)
          const revenue = sales * p.price
          return (
            <div
              key={p.id}
              className="grid grid-cols-1 md:grid-cols-[1fr_100px_120px_100px_80px] gap-4 px-5 py-3 items-center border-b border-bg-border last:border-b-0 hover:bg-bg-elevated/30 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-10 h-10 rounded-lg flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${p.theme.from}, ${p.theme.to})` }}
                />
                <div className="min-w-0">
                  <div className="font-display font-semibold text-ink text-sm truncate">{p.title}</div>
                  <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-0.5">
                    {p.isBestseller && <span className="text-mango">Bestseller</span>}
                    <span>★ {p.rating}</span>
                  </div>
                </div>
              </div>
              <div className="font-display font-bold text-ink">₹{p.price}</div>
              <div className="text-sm text-ink-muted">{sales} sales</div>
              <div className="font-display font-bold text-mango">₹{revenue.toLocaleString()}</div>
              <div className="flex items-center gap-1 justify-end">
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-ink-dim hover:text-cyan-neon hover:bg-bg-elevated transition-colors">
                  <Eye size={14} />
                </button>
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-ink-dim hover:text-mango hover:bg-bg-elevated transition-colors">
                  <Edit3 size={14} />
                </button>
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-ink-dim hover:text-ink hover:bg-bg-elevated transition-colors">
                  <MoreVertical size={14} />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AddProduct() {
  const toast = useToast()
  const [form, setForm] = useState({
    title: '', description: '', price: '', category: '', tags: '',
  })

  const submit = (e) => {
    e.preventDefault()
    toast.success('Product submitted!', 'It\'s under review. We\'ll notify you within 24h.', { duration: 3000 })
    setForm({ title: '', description: '', price: '', category: '', tags: '' })
  }

  return (
    <div>
      <PageHeader title="Add New Product" subtitle="List a new asset on MangoBite. Our team reviews submissions within 24 hours." />

      <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-5">
          <Section title="Basic Info">
            <div className="space-y-4">
              <AuthInput
                label="Product Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Mango Dashboard Kit Pro"
                required
              />
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1">
                  Description <span className="text-mango">*</span>
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Tell customers what makes your product special..."
                  rows={6}
                  className="auth-input w-full resize-none"
                  style={{
                    width: '100%',
                    background: 'rgba(19, 19, 31, 0.6)',
                    border: '1px solid rgba(35, 35, 58, 1)',
                    borderRadius: '10px',
                    padding: '12px 14px',
                    color: '#F5F5FA',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    outline: 'none',
                  }}
                />
              </div>
            </div>
          </Section>

          <Section title="Pricing & Category">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AuthInput
                label="Price (₹)"
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="49"
                required
              />
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1">
                  Category <span className="text-mango">*</span>
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full"
                  style={{
                    background: 'rgba(19, 19, 31, 0.6)',
                    border: '1px solid rgba(35, 35, 58, 1)',
                    borderRadius: '10px',
                    padding: '12px 14px',
                    color: '#F5F5FA',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    outline: 'none',
                  }}
                >
                  <option value="">Select category</option>
                  <option>Web & App Dev</option>
                  <option>HRM Software</option>
                  <option>CRM Software</option>
                  <option>E-Commerce</option>
                  <option>Templates</option>
                </select>
              </div>
            </div>
            <div className="mt-4">
              <AuthInput
                label="Tags (comma separated)"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                placeholder="React, Tailwind, Dashboard"
              />
            </div>
          </Section>

          <Section title="Files & Media">
            <div
              className="rounded-xl border-2 border-dashed p-10 text-center cursor-none"
              style={{ borderColor: 'rgba(35, 35, 58, 1)' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(176, 38, 255, 0.5)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(35, 35, 58, 1)' }}
            >
              <Download size={32} className="text-ink-dim mx-auto mb-3" />
              <div className="font-display font-bold text-ink">Drop your files here</div>
              <div className="text-xs text-ink-muted mt-1">or click to browse · ZIP up to 100MB</div>
            </div>
          </Section>
        </div>

        {/* Side actions */}
        <div className="space-y-5">
          <Section title="Publish">
            <p className="text-xs text-ink-muted leading-relaxed mb-4">
              Submit your product for review. Our team checks every listing within 24 hours to ensure quality.
            </p>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #B026FF, #7A1FCC)',
                color: 'white',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 24px rgba(176, 38, 255, 0.5)' }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none' }}
            >
              Submit for Review
            </button>
            <button
              type="button"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-display font-semibold text-sm border border-bg-border text-ink-muted hover:text-ink hover:border-ink-dim transition-all duration-200 mt-2"
            >
              Save as Draft
            </button>
          </Section>

          <Section title="Tips">
            <ul className="space-y-2.5 text-xs text-ink-muted">
              <li className="flex items-start gap-2">
                <span className="text-mango mt-0.5">●</span>
                Use clear, descriptive titles
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-neon mt-0.5">●</span>
                Add high-quality screenshots
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-neon mt-0.5">●</span>
                Include detailed documentation
              </li>
              <li className="flex items-start gap-2">
                <span className="text-mango mt-0.5">●</span>
                Set competitive pricing
              </li>
            </ul>
          </Section>
        </div>
      </form>
    </div>
  )
}

function Analytics() {
  return (
    <div>
      <PageHeader title="Analytics" subtitle="Deep dive into your store's performance." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Eye} label="Page Views" value="24,580" trend="+12%" trendUp color="#00F0FF" />
        <StatCard icon={ShoppingBag} label="Conversions" value="3.4%" trend="+0.8%" trendUp color="#FFD60A" />
        <StatCard icon={DollarSign} label="Avg Order" value="₹147" trend="−2%" color="#B026FF" />
        <StatCard icon={Users} label="New Customers" value="184" trend="+38" trendUp color="#00E676" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Section title="Revenue Trend" subtitle="Last 30 days">
          <SalesChart />
        </Section>
        <Section title="Top Categories">
          <CategoryBars />
        </Section>
      </div>
    </div>
  )
}

function Earnings() {
  return (
    <div>
      <PageHeader title="Earnings" subtitle="Track your revenue, payouts, and pending balances." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <BigStat label="Total Earned" value="₹2,84,200" sublabel="Lifetime" color="#FFD60A" />
        <BigStat label="Available" value="₹42,800" sublabel="Ready to withdraw" color="#00E676" />
        <BigStat label="Pending" value="₹12,400" sublabel="Clears in 7 days" color="#B026FF" />
      </div>

      <Section title="Payout History">
        <div className="space-y-2.5">
          {[
            { date: 'May 1, 2026', amount: 38400, status: 'Paid', txn: 'TXN8K4J2' },
            { date: 'April 1, 2026', amount: 42100, status: 'Paid', txn: 'TXN7H2L9' },
            { date: 'March 1, 2026', amount: 35900, status: 'Paid', txn: 'TXN6F8M3' },
          ].map((p) => (
            <div key={p.txn} className="flex items-center justify-between p-3 rounded-xl bg-bg-card border border-bg-border">
              <div>
                <div className="font-display font-bold text-ink text-sm">{p.date}</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-0.5">{p.txn}</div>
              </div>
              <div className="text-right">
                <div className="font-display font-bold text-mango">₹{p.amount.toLocaleString()}</div>
                <span
                  className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded inline-block mt-1"
                  style={{ background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', border: '1px solid rgba(0, 230, 118, 0.4)' }}
                >
                  {p.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

function ComingSoon({ title }) {
  return (
    <div>
      <PageHeader title={title} subtitle="This section is coming soon." />
      <div
        className="rounded-2xl p-12 text-center"
        style={{
          background: 'rgba(19, 19, 31, 0.6)',
          border: '1px solid rgba(35, 35, 58, 1)',
        }}
      >
        <div className="text-6xl mb-4">🚧</div>
        <h3 className="font-display font-bold text-2xl text-ink">Under Construction</h3>
        <p className="text-ink-muted mt-2">We're working hard to ship this. Check back soon!</p>
      </div>
    </div>
  )
}

/* === Reusables === */

function StatCard({ icon: Icon, label, value, trend, trendUp, color }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="relative rounded-2xl p-5 overflow-hidden"
      style={{
        background: 'rgba(19, 19, 31, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(35, 35, 58, 1)',
      }}
    >
      <div
        className="absolute -top-12 -right-12 w-24 h-24 rounded-full opacity-15"
        style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
      />
      <div
        className="relative w-10 h-10 rounded-xl flex items-center justify-center mb-3"
        style={{ background: `${color}15`, border: `1px solid ${color}40` }}
      >
        <Icon size={16} style={{ color }} strokeWidth={2} />
      </div>
      <div className="font-display font-bold text-3xl text-ink relative" style={{ textShadow: `0 0 16px ${color}30` }}>
        {value}
      </div>
      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mt-1 relative">
        {label}
      </div>
      <div className="text-[10px] mt-1 relative flex items-center gap-1" style={{ color: trendUp ? '#00E676' : '#9A9AB5' }}>
        {trendUp !== undefined && (trendUp ? <ArrowUp size={10} /> : <ArrowDown size={10} />)}
        {trend}
      </div>
    </motion.div>
  )
}

function BigStat({ label, value, sublabel, color }) {
  return (
    <div
      className="relative rounded-2xl p-6 overflow-hidden"
      style={{
        background: 'rgba(19, 19, 31, 0.85)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${color}30`,
        boxShadow: `0 0 24px ${color}10`,
      }}
    >
      <div
        className="absolute -bottom-16 -right-16 w-32 h-32 rounded-full opacity-15"
        style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
      />
      <div className="relative">
        <div className="text-[10px] font-mono uppercase tracking-widest" style={{ color }}>
          {label}
        </div>
        <div
          className="font-display font-bold text-4xl mt-2"
          style={{ color, textShadow: `0 0 24px ${color}40` }}
        >
          {value}
        </div>
        <div className="text-xs text-ink-muted mt-1">{sublabel}</div>
      </div>
    </div>
  )
}

function Section({ title, subtitle, children, link, action }) {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(19, 19, 31, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(35, 35, 58, 1)',
      }}
    >
      <div className="flex items-center justify-between p-5 border-b border-bg-border">
        <div>
          <h3 className="font-display font-bold text-ink">{title}</h3>
          {subtitle && <p className="text-[11px] text-ink-dim mt-0.5">{subtitle}</p>}
        </div>
        {link && (
          <Link to={link.href} className="text-xs font-display font-semibold text-mango hover:gap-3 inline-flex items-center gap-2 transition-all">
            {link.label}
            <ArrowUp size={12} strokeWidth={2.5} className="rotate-90" />
          </Link>
        )}
        {action}
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

function SalesChart() {
  // Generate dummy 30-day data
  const data = useMemo(() => {
    const days = []
    let baseline = 100
    for (let i = 0; i < 30; i++) {
      const variation = Math.sin(i * 0.4) * 30 + Math.random() * 40
      baseline += (Math.random() - 0.4) * 15
      days.push(Math.max(20, baseline + variation))
    }
    return days
  }, [])

  const max = Math.max(...data)
  const min = Math.min(...data)

  // Build SVG path
  const width = 100
  const height = 40
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - ((v - min) / (max - min)) * height
    return [x, y]
  })

  const pathD = points.reduce((acc, [x, y], i) => {
    if (i === 0) return `M ${x} ${y}`
    return `${acc} L ${x} ${y}`
  }, '')

  const areaD = `${pathD} L ${width} ${height} L 0 ${height} Z`

  return (
    <div className="relative h-48">
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="w-full h-full">
        <defs>
          <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD60A" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FFD60A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#salesGradient)" />
        <path d={pathD} stroke="#FFD60A" strokeWidth="0.4" fill="none" vectorEffect="non-scaling-stroke"
          style={{ filter: 'drop-shadow(0 0 4px rgba(255, 214, 10, 0.6))' }}
        />
      </svg>
      <div className="flex items-center justify-between mt-2 text-[10px] font-mono uppercase tracking-widest text-ink-dim">
        <span>30 days ago</span>
        <span>Today</span>
      </div>
    </div>
  )
}

function CategoryBars() {
  const cats = [
    { name: 'Templates', value: 86, color: '#FFD60A' },
    { name: 'Plugins', value: 62, color: '#00F0FF' },
    { name: 'Scripts', value: 48, color: '#B026FF' },
    { name: 'Courses', value: 34, color: '#00E676' },
    { name: 'Graphics', value: 22, color: '#FF3D71' },
  ]

  return (
    <div className="space-y-3">
      {cats.map((c, idx) => (
        <div key={c.name}>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-display font-semibold text-ink">{c.name}</span>
            <span className="font-mono text-ink-muted">{c.value}%</span>
          </div>
          <div className="h-2 rounded-full bg-bg-card overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${c.value}%` }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${c.color}, ${c.color}88)`,
                boxShadow: `0 0 8px ${c.color}60`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function TopProductRow({ product, rank, sales }) {
  return (
    <div className="flex items-center gap-3 p-2.5 rounded-lg bg-bg-card border border-bg-border">
      <div
        className="w-7 h-7 rounded-md flex items-center justify-center font-display font-bold text-xs flex-shrink-0"
        style={{
          background: rank <= 3 ? 'linear-gradient(135deg, #FFD60A, #F2B807)' : 'rgba(35, 35, 58, 1)',
          color: rank <= 3 ? '#07070C' : '#9A9AB5',
        }}
      >
        {rank}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-display font-semibold text-ink text-xs truncate">{product.title}</div>
        <div className="text-[10px] text-ink-dim">{sales} sales</div>
      </div>
      <div className="font-display font-bold text-mango text-xs">₹{(sales * product.price / 1000).toFixed(1)}k</div>
    </div>
  )
}

function RecentOrderRow({ product, time }) {
  return (
    <div className="flex items-center gap-3 p-2.5 rounded-lg bg-bg-card border border-bg-border">
      <div
        className="w-9 h-9 rounded-lg flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${product.theme.from}, ${product.theme.to})` }}
      />
      <div className="flex-1 min-w-0">
        <div className="font-display font-semibold text-ink text-sm truncate">{product.title}</div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-0.5">{time}</div>
      </div>
      <div className="font-display font-bold text-mango text-sm">+₹{product.price}</div>
    </div>
  )
}
