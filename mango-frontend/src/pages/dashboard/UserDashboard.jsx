import { useState, useMemo } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, ShoppingBag, Download, Heart, User, CreditCard, Bell,
  Star, TrendingUp, Package, Eye, ArrowRight, Calendar, Award,
  Mail, Phone, MapPin, Edit3, Plus, Trash2, Check, CheckCircle,
  Smartphone, Wallet, Building2, Shield, Sparkles, Tag, Gift,
  AlertCircle, BellOff, CircleCheck, Info, Zap
} from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/ui/Badge'
import AuthInput from '../../components/ui/AuthInput'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { generateProducts } from '../../data/products'

const userNav = [
  {
    items: [
      { label: 'Overview', icon: LayoutDashboard, href: '/dashboard' },
    ],
  },
  {
    label: 'Shopping',
    items: [
      { label: 'My Orders', icon: ShoppingBag, href: '/dashboard/orders', badge: '3' },
      { label: 'Downloads', icon: Download, href: '/dashboard/downloads' },
      { label: 'Wishlist', icon: Heart, href: '/dashboard/wishlist', badge: '8' },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Profile', icon: User, href: '/dashboard/profile' },
      { label: 'Payment Methods', icon: CreditCard, href: '/dashboard/payment' },
      { label: 'Notifications', icon: Bell, href: '/dashboard/notifications' },
    ],
  },
]

export default function UserDashboard() {
  return (
    <DashboardLayout nav={userNav} requiredRole="buyer" brandColor="#00F0FF">
      <Routes>
        <Route index element={<Overview />} />
        <Route path="orders" element={<Orders />} />
        <Route path="downloads" element={<Downloads />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="profile" element={<Profile />} />
        <Route path="payment" element={<PaymentMethods />} />
        <Route path="notifications" element={<Notifications />} />
      </Routes>
    </DashboardLayout>
  )
}

function PageHeader({ title, subtitle, badge }) {
  return (
    <div className="mb-8">
      {badge && <Badge variant="cyan">{badge}</Badge>}
      <h1 className="font-display font-bold text-3xl md:text-4xl text-gradient-mango leading-tight mt-3">
        {title}
      </h1>
      {subtitle && <p className="text-ink-muted mt-2">{subtitle}</p>}
    </div>
  )
}

function Overview() {
  const { user } = useAuth()
  const recentOrders = useMemo(() => generateProducts('user-orders', 3), [])

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'machi'}! 👋`}
        subtitle="Here's a quick snapshot of your activity on MangoBite."
      />

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={ShoppingBag} label="Total Orders" value="12" trend="+3 this month" color="#00F0FF" />
        <StatCard icon={Download} label="Downloads" value="47" trend="Lifetime" color="#FFD60A" />
        <StatCard icon={Heart} label="Wishlist Items" value="8" trend="Last added 2d ago" color="#B026FF" />
        <StatCard icon={Award} label="Total Saved" value="₹2,340" trend="With coupons" color="#00E676" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        {/* Recent orders */}
        <Section title="Recent Orders" link={{ label: 'View All', href: '/dashboard/orders' }}>
          <div className="space-y-3">
            {recentOrders.map((p, idx) => (
              <OrderRow key={p.id} product={p} status={['Delivered', 'Processing', 'Delivered'][idx]} />
            ))}
          </div>
        </Section>

        {/* Right rail */}
        <div className="space-y-6">
          <Section title="Quick Actions">
            <div className="space-y-2">
              <QuickAction icon={ShoppingBag} label="Browse new arrivals" href="/category/new" color="#00F0FF" />
              <QuickAction icon={Heart} label="View wishlist" href="/dashboard/wishlist" color="#FFD60A" />
              <QuickAction icon={Download} label="Re-download purchases" href="/dashboard/downloads" color="#B026FF" />
            </div>
          </Section>

          <Section title="Account Status">
            <div className="space-y-3">
              <StatusRow label="Email verified" status="ok" />
              <StatusRow label="Phone verified" status="pending" />
              <StatusRow label="2FA enabled" status="off" />
            </div>
          </Section>
        </div>
      </div>
    </div>
  )
}

function Orders() {
  const orders = useMemo(() => generateProducts('user-orders-all', 6), [])

  return (
    <div>
      <PageHeader title="My Orders" subtitle="All your purchases in one place." badge={`${orders.length} total`} />

      <div className="space-y-3">
        {orders.map((p, idx) => {
          const status = ['Delivered', 'Processing', 'Delivered', 'Delivered', 'Refunded', 'Delivered'][idx]
          return <OrderRow key={p.id} product={p} status={status} detailed />
        })}
      </div>
    </div>
  )
}

function Downloads() {
  const downloads = useMemo(() => generateProducts('user-downloads', 8), [])

  return (
    <div>
      <PageHeader title="Downloads" subtitle="All your purchased assets. Re-download anytime — they're yours forever." badge={`${downloads.length} files`} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {downloads.map((p) => (
          <DownloadRow key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}

function Wishlist() {
  const wishlist = useMemo(() => generateProducts('user-wishlist', 6), [])

  return (
    <div>
      <PageHeader title="Wishlist" subtitle="Items you saved for later. Move them to cart when you're ready." badge={`${wishlist.length} saved`} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {wishlist.map((p) => (
          <WishlistCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}

function Profile() {
  const { user } = useAuth()
  const toast = useToast()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    location: 'Chennai, Tamil Nadu',
  })

  const save = () => {
    setEditing(false)
    toast.success('Profile updated', 'Changes saved successfully', { duration: 2000 })
  }

  return (
    <div>
      <PageHeader title="Profile" subtitle="Manage your personal information and preferences." />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        <Section
          title="Personal Information"
          action={
            <button
              onClick={() => (editing ? save() : setEditing(true))}
              className="inline-flex items-center gap-2 text-xs font-display font-bold text-mango hover:gap-3 transition-all"
            >
              {editing ? 'Save Changes' : <><Edit3 size={12} />Edit</>}
            </button>
          }
        >
          <div className="space-y-4">
            {editing ? (
              <>
                <AuthInput label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} icon={User} />
                <AuthInput label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} icon={Mail} />
                <AuthInput label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} icon={Phone} placeholder="+91 98765 43210" />
                <AuthInput label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} icon={MapPin} />
              </>
            ) : (
              <>
                <InfoRow icon={User} label="Full Name" value={form.name} />
                <InfoRow icon={Mail} label="Email" value={form.email} />
                <InfoRow icon={Phone} label="Phone" value={form.phone || 'Not added'} />
                <InfoRow icon={MapPin} label="Location" value={form.location} />
              </>
            )}
          </div>
        </Section>

        <div className="space-y-6">
          <Section title="Avatar">
            <div className="flex flex-col items-center text-center">
              <div
                className="w-24 h-24 rounded-2xl flex items-center justify-center font-display font-bold text-3xl text-bg-base"
                style={{
                  background: 'linear-gradient(135deg, #00F0FF, #B026FF)',
                  boxShadow: '0 0 32px rgba(0, 240, 255, 0.4)',
                }}
              >
                {user?.avatar || user?.name?.[0]?.toUpperCase() || '?'}
              </div>
              <button className="mt-4 text-xs font-mono uppercase tracking-widest text-cyan-neon hover:underline">
                Change Avatar
              </button>
            </div>
          </Section>

          <Section title="Member Since">
            <div className="flex items-center gap-3">
              <Calendar size={16} className="text-mango" />
              <div>
                <div className="text-sm text-ink">May 2026</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">2 weeks ago</div>
              </div>
            </div>
          </Section>
        </div>
      </div>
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

/* === Reusable bits === */

function StatCard({ icon: Icon, label, value, trend, color }) {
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
      <div className="text-[10px] text-ink-dim mt-1 relative">{trend}</div>
    </motion.div>
  )
}

function Section({ title, children, link, action }) {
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
        <h3 className="font-display font-bold text-ink">{title}</h3>
        {link && (
          <Link to={link.href} className="text-xs font-display font-semibold text-cyan-neon hover:gap-3 inline-flex items-center gap-2 transition-all">
            {link.label}
            <ArrowRight size={12} strokeWidth={2.5} />
          </Link>
        )}
        {action}
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

function OrderRow({ product, status, detailed = false }) {
  const statusConfig = {
    Delivered: { color: '#00E676', bg: 'rgba(0, 230, 118, 0.1)' },
    Processing: { color: '#FFD60A', bg: 'rgba(255, 214, 10, 0.1)' },
    Refunded: { color: '#FF3D71', bg: 'rgba(255, 61, 113, 0.1)' },
  }
  const cfg = statusConfig[status] || statusConfig.Delivered

  return (
    <div className="flex items-center gap-4 p-3 rounded-xl bg-bg-card border border-bg-border hover:border-cyan-neon/30 transition-colors">
      <div
        className="w-12 h-12 rounded-lg flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${product.theme.from}, ${product.theme.to})` }}
      />
      <div className="flex-1 min-w-0">
        <div className="font-display font-bold text-ink text-sm truncate">{product.title}</div>
        <div className="text-xs text-ink-muted">by {product.seller}</div>
      </div>
      {detailed && (
        <div className="hidden md:block text-right">
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">Order ID</div>
          <div className="text-xs font-mono text-ink-muted">#MB{product.id.slice(-6).toUpperCase()}</div>
        </div>
      )}
      <div className="text-right">
        <div className="font-display font-bold text-mango text-sm">₹{product.price}</div>
        <span
          className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded mt-1 inline-block"
          style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}40` }}
        >
          {status}
        </span>
      </div>
    </div>
  )
}

function DownloadRow({ product }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-card border border-bg-border">
      <div
        className="w-12 h-12 rounded-lg flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${product.theme.from}, ${product.theme.to})` }}
      />
      <div className="flex-1 min-w-0">
        <div className="font-display font-bold text-ink text-sm truncate">{product.title}</div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-0.5">v2.1.0 · 24.3 MB</div>
      </div>
      <button
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-display font-bold text-bg-base"
        style={{ background: 'linear-gradient(135deg, #FFD60A, #F2B807)' }}
      >
        <Download size={12} strokeWidth={2.5} />
        Get
      </button>
    </div>
  )
}

function WishlistCard({ product }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-bg-card border border-bg-border hover:border-purple-neon/30 transition-colors">
      <div
        className="aspect-video relative"
        style={{ background: `linear-gradient(135deg, ${product.theme.from}, ${product.theme.to})` }}
      >
        <button
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center"
          aria-label="Remove"
        >
          <Heart size={12} className="text-mango" fill="#FFD60A" strokeWidth={0} />
        </button>
      </div>
      <div className="p-3">
        <div className="font-display font-bold text-ink text-sm truncate">{product.title}</div>
        <div className="flex items-center justify-between mt-2">
          <span className="font-display font-bold text-mango">₹{product.price}</span>
          <button className="text-xs font-mono uppercase tracking-widest text-cyan-neon hover:underline">
            Move to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

function QuickAction({ icon: Icon, label, href, color }) {
  return (
    <Link
      to={href}
      className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-bg-card transition-colors group"
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}15`, border: `1px solid ${color}40` }}
      >
        <Icon size={14} style={{ color }} strokeWidth={2} />
      </div>
      <span className="text-sm text-ink flex-1">{label}</span>
      <ArrowRight size={12} className="text-ink-dim group-hover:text-cyan-neon transition-colors" strokeWidth={2.5} />
    </Link>
  )
}

function StatusRow({ label, status }) {
  const cfg = {
    ok: { color: '#00E676', label: 'Verified' },
    pending: { color: '#FFD60A', label: 'Pending' },
    off: { color: '#5E5E7A', label: 'Off' },
  }[status]
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-ink-muted">{label}</span>
      <span
        className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded"
        style={{ background: `${cfg.color}15`, color: cfg.color, border: `1px solid ${cfg.color}40` }}
      >
        {cfg.label}
      </span>
    </div>
  )
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-bg-border last:border-b-0">
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(0, 240, 255, 0.1)', border: '1px solid rgba(0, 240, 255, 0.3)' }}
      >
        <Icon size={14} className="text-cyan-neon" strokeWidth={2} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">{label}</div>
        <div className="text-sm text-ink truncate">{value}</div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   PAYMENT METHODS PAGE
   ═══════════════════════════════════════════════════════════════════════ */

function PaymentMethods() {
  const { addToast } = useToast()

  // Mock initial state - cards and UPI IDs
  const [cards, setCards] = useState([
    {
      id: 'card-1',
      type: 'visa',
      last4: '4242',
      holderName: 'Amirtharaj B',
      expiry: '08/27',
      isDefault: true,
    },
    {
      id: 'card-2',
      type: 'mastercard',
      last4: '8881',
      holderName: 'Amirtharaj B',
      expiry: '11/26',
      isDefault: false,
    },
  ])

  const [upiIds, setUpiIds] = useState([
    { id: 'upi-1', vpa: 'amirtharaj@oksbi', isDefault: false },
  ])

  // Add card form state
  const [showAddCard, setShowAddCard] = useState(false)
  const [showAddUpi, setShowAddUpi] = useState(false)
  const [cardForm, setCardForm] = useState({ holderName: '', number: '', expiry: '', cvv: '' })
  const [upiForm, setUpiForm] = useState('')

  // Format card number with spaces (1234 5678 9012 3456)
  const formatCardNumber = (val) => {
    return val
      .replace(/\D/g, '')
      .slice(0, 16)
      .replace(/(.{4})/g, '$1 ')
      .trim()
  }

  // Format expiry as MM/YY
  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4)
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`
    return digits
  }

  const detectCardType = (number) => {
    const num = number.replace(/\s/g, '')
    if (num.startsWith('4')) return 'visa'
    if (num.startsWith('5') || num.startsWith('2')) return 'mastercard'
    if (num.startsWith('3')) return 'amex'
    if (num.startsWith('6')) return 'rupay'
    return 'card'
  }

  const handleAddCard = (e) => {
    e.preventDefault()
    const num = cardForm.number.replace(/\s/g, '')
    if (!cardForm.holderName.trim() || num.length < 13 || !cardForm.expiry || cardForm.cvv.length < 3) {
      addToast('Please fill in all card details correctly', 'error')
      return
    }
    const newCard = {
      id: `card-${Date.now()}`,
      type: detectCardType(num),
      last4: num.slice(-4),
      holderName: cardForm.holderName,
      expiry: cardForm.expiry,
      isDefault: cards.length === 0 && upiIds.length === 0,
    }
    setCards([...cards, newCard])
    setCardForm({ holderName: '', number: '', expiry: '', cvv: '' })
    setShowAddCard(false)
    addToast('Card added successfully', 'success')
  }

  const handleAddUpi = (e) => {
    e.preventDefault()
    if (!upiForm.includes('@') || upiForm.length < 5) {
      addToast('Please enter a valid UPI ID (e.g. name@bank)', 'error')
      return
    }
    const newUpi = {
      id: `upi-${Date.now()}`,
      vpa: upiForm.toLowerCase(),
      isDefault: cards.length === 0 && upiIds.length === 0,
    }
    setUpiIds([...upiIds, newUpi])
    setUpiForm('')
    setShowAddUpi(false)
    addToast('UPI ID added successfully', 'success')
  }

  const setDefault = (type, id) => {
    setCards(cards.map((c) => ({ ...c, isDefault: type === 'card' && c.id === id })))
    setUpiIds(upiIds.map((u) => ({ ...u, isDefault: type === 'upi' && u.id === id })))
    addToast('Default payment method updated', 'success')
  }

  const deleteCard = (id) => {
    const wasDefault = cards.find((c) => c.id === id)?.isDefault
    const remaining = cards.filter((c) => c.id !== id)
    // If we deleted the default, promote first card if exists
    if (wasDefault && remaining.length > 0) {
      remaining[0].isDefault = true
    } else if (wasDefault && upiIds.length > 0) {
      setUpiIds(upiIds.map((u, i) => ({ ...u, isDefault: i === 0 })))
    }
    setCards(remaining)
    addToast('Card removed', 'success')
  }

  const deleteUpi = (id) => {
    const wasDefault = upiIds.find((u) => u.id === id)?.isDefault
    const remaining = upiIds.filter((u) => u.id !== id)
    if (wasDefault && remaining.length > 0) {
      remaining[0].isDefault = true
    } else if (wasDefault && cards.length > 0) {
      setCards(cards.map((c, i) => ({ ...c, isDefault: i === 0 })))
    }
    setUpiIds(remaining)
    addToast('UPI ID removed', 'success')
  }

  const totalMethods = cards.length + upiIds.length

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h2 className="font-display font-bold text-3xl text-gradient-mango">Payment Methods</h2>
        <p className="text-ink-muted mt-1 text-sm">
          Manage your saved cards and UPI IDs. Your default method will be pre-selected at checkout.
        </p>
      </div>

      {/* Info note */}
      <div
        className="flex items-start gap-3 p-4 rounded-xl mb-6"
        style={{
          background: 'rgba(0, 240, 255, 0.06)',
          border: '1px solid rgba(0, 240, 255, 0.2)',
        }}
      >
        <Info size={16} className="text-cyan-neon flex-shrink-0 mt-0.5" />
        <div className="text-sm text-ink-muted">
          You can still choose a different payment method during checkout — UPI, netbanking, wallets, and more are available on the payment screen.
        </div>
      </div>

      {/* CARDS SECTION */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CreditCard size={16} className="text-mango" />
            <h3 className="font-display font-semibold text-lg text-ink">Saved Cards</h3>
            <span className="text-xs font-mono text-ink-dim">({cards.length})</span>
          </div>
          {!showAddCard && (
            <button
              onClick={() => { setShowAddCard(true); setShowAddUpi(false) }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-display font-semibold text-mango border border-mango/40 hover:bg-mango/10 transition-colors"
            >
              <Plus size={14} strokeWidth={2.5} />
              Add Card
            </button>
          )}
        </div>

        {/* Add card form */}
        <AnimatePresence>
          {showAddCard && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleAddCard}
              className="overflow-hidden mb-4"
            >
              <div
                className="p-5 rounded-xl"
                style={{
                  background: 'rgba(19, 19, 31, 0.85)',
                  border: '1px solid rgba(255, 214, 10, 0.25)',
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="md:col-span-2">
                    <AuthInput
                      label="Cardholder Name"
                      icon={User}
                      value={cardForm.holderName}
                      onChange={(e) => setCardForm({ ...cardForm, holderName: e.target.value })}
                      placeholder="As shown on the card"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <AuthInput
                      label="Card Number"
                      icon={CreditCard}
                      value={cardForm.number}
                      onChange={(e) => setCardForm({ ...cardForm, number: formatCardNumber(e.target.value) })}
                      placeholder="1234 5678 9012 3456"
                      inputMode="numeric"
                    />
                  </div>
                  <AuthInput
                    label="Expiry"
                    icon={Calendar}
                    value={cardForm.expiry}
                    onChange={(e) => setCardForm({ ...cardForm, expiry: formatExpiry(e.target.value) })}
                    placeholder="MM/YY"
                    inputMode="numeric"
                  />
                  <AuthInput
                    label="CVV"
                    icon={Shield}
                    type="password"
                    value={cardForm.cvv}
                    onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                    placeholder="•••"
                    inputMode="numeric"
                  />
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-mango text-bg-base font-display font-semibold text-sm hover:brightness-110 transition-all"
                  >
                    Save Card
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowAddCard(false); setCardForm({ holderName: '', number: '', expiry: '', cvv: '' }) }}
                    className="px-5 py-2.5 rounded-lg border border-bg-border text-ink-muted font-display font-semibold text-sm hover:text-ink hover:border-ink-muted transition-all"
                  >
                    Cancel
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-3 text-[10px] font-mono uppercase tracking-widest text-ink-dim">
                  <Shield size={10} /> Demo only — no real payment data is stored
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Card list */}
        {cards.length === 0 && !showAddCard ? (
          <div
            className="p-8 rounded-xl text-center"
            style={{
              background: 'rgba(19, 19, 31, 0.5)',
              border: '1px dashed rgba(35, 35, 58, 1)',
            }}
          >
            <CreditCard size={28} className="mx-auto text-ink-dim mb-2" strokeWidth={1.5} />
            <p className="text-sm text-ink-muted">No cards saved yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {cards.map((card) => (
              <PaymentRow
                key={card.id}
                kind="card"
                item={card}
                onSetDefault={() => setDefault('card', card.id)}
                onDelete={() => deleteCard(card.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* UPI SECTION */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Smartphone size={16} className="text-cyan-neon" />
            <h3 className="font-display font-semibold text-lg text-ink">UPI IDs</h3>
            <span className="text-xs font-mono text-ink-dim">({upiIds.length})</span>
          </div>
          {!showAddUpi && (
            <button
              onClick={() => { setShowAddUpi(true); setShowAddCard(false) }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-display font-semibold text-cyan-neon border border-cyan-neon/40 hover:bg-cyan-neon/10 transition-colors"
            >
              <Plus size={14} strokeWidth={2.5} />
              Add UPI ID
            </button>
          )}
        </div>

        {/* Add UPI form */}
        <AnimatePresence>
          {showAddUpi && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleAddUpi}
              className="overflow-hidden mb-4"
            >
              <div
                className="p-5 rounded-xl"
                style={{
                  background: 'rgba(19, 19, 31, 0.85)',
                  border: '1px solid rgba(0, 240, 255, 0.25)',
                }}
              >
                <AuthInput
                  label="UPI ID"
                  icon={Smartphone}
                  value={upiForm}
                  onChange={(e) => setUpiForm(e.target.value)}
                  placeholder="yourname@bank"
                />
                <p className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-2">
                  Examples: name@oksbi · name@paytm · name@ybl · name@upi
                </p>
                <div className="flex gap-2 mt-4">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-cyan-neon text-bg-base font-display font-semibold text-sm hover:brightness-110 transition-all"
                  >
                    Save UPI ID
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowAddUpi(false); setUpiForm('') }}
                    className="px-5 py-2.5 rounded-lg border border-bg-border text-ink-muted font-display font-semibold text-sm hover:text-ink hover:border-ink-muted transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* UPI list */}
        {upiIds.length === 0 && !showAddUpi ? (
          <div
            className="p-8 rounded-xl text-center"
            style={{
              background: 'rgba(19, 19, 31, 0.5)',
              border: '1px dashed rgba(35, 35, 58, 1)',
            }}
          >
            <Smartphone size={28} className="mx-auto text-ink-dim mb-2" strokeWidth={1.5} />
            <p className="text-sm text-ink-muted">No UPI IDs saved yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upiIds.map((upi) => (
              <PaymentRow
                key={upi.id}
                kind="upi"
                item={upi}
                onSetDefault={() => setDefault('upi', upi.id)}
                onDelete={() => deleteUpi(upi.id)}
              />
            ))}
          </div>
        )}
      </div>

      {totalMethods === 0 && (
        <div className="mt-6 p-4 rounded-xl text-center text-sm text-ink-muted" style={{ background: 'rgba(176, 38, 255, 0.06)', border: '1px solid rgba(176, 38, 255, 0.2)' }}>
          Add at least one payment method to enable faster checkout.
        </div>
      )}
    </div>
  )
}

function PaymentRow({ kind, item, onSetDefault, onDelete }) {
  const isCard = kind === 'card'
  const accent = isCard ? '#FFD60A' : '#00F0FF'

  // Card brand label
  const brandLabel = {
    visa: 'VISA',
    mastercard: 'Mastercard',
    amex: 'Amex',
    rupay: 'RuPay',
    card: 'Card',
  }[item.type]

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative p-4 rounded-xl flex items-center gap-4 transition-all"
      style={{
        background: 'rgba(19, 19, 31, 0.85)',
        border: `1px solid ${item.isDefault ? accent + '60' : 'rgba(35, 35, 58, 1)'}`,
        boxShadow: item.isDefault ? `0 0 20px ${accent}20` : 'none',
      }}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: `${accent}15`,
          border: `1px solid ${accent}40`,
        }}
      >
        {isCard ? (
          <CreditCard size={20} style={{ color: accent }} strokeWidth={2} />
        ) : (
          <Smartphone size={20} style={{ color: accent }} strokeWidth={2} />
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          {isCard ? (
            <>
              <span className="font-display font-semibold text-sm text-ink">{brandLabel} •••• {item.last4}</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">Exp {item.expiry}</span>
            </>
          ) : (
            <span className="font-display font-semibold text-sm text-ink font-mono">{item.vpa}</span>
          )}
          {item.isDefault && (
            <span
              className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded"
              style={{
                background: `${accent}20`,
                color: accent,
                border: `1px solid ${accent}40`,
              }}
            >
              ★ Default
            </span>
          )}
        </div>
        {isCard && (
          <div className="text-xs text-ink-muted mt-0.5 truncate">{item.holderName}</div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {!item.isDefault && (
          <button
            onClick={onSetDefault}
            className="px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-widest text-ink-muted border border-bg-border hover:text-ink hover:border-ink-muted transition-colors"
            title="Set as default payment method"
          >
            Set Default
          </button>
        )}
        <button
          onClick={onDelete}
          className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-dim hover:text-red-400 hover:bg-red-400/10 transition-colors border border-transparent hover:border-red-400/30"
          title="Remove this payment method"
          aria-label="Remove"
        >
          <Trash2 size={14} strokeWidth={2} />
        </button>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   NOTIFICATIONS PAGE
   ═══════════════════════════════════════════════════════════════════════ */

function Notifications() {
  const { addToast } = useToast()

  // Mock notifications data
  const [notifs, setNotifs] = useState([
    {
      id: 'n-1',
      type: 'order',
      title: 'Order delivered',
      body: 'Your purchase "React Dashboard Pro" is ready to download.',
      timestamp: '15 min ago',
      read: false,
    },
    {
      id: 'n-2',
      type: 'deal',
      title: '50% off Hot Deals!',
      body: 'Limited time — Velicham, Game Changer, Sigapen up to 50% off.',
      timestamp: '2 hours ago',
      read: false,
    },
    {
      id: 'n-3',
      type: 'order',
      title: 'New invoice available',
      body: 'Invoice #MB-2026-0142 for your last purchase is ready.',
      timestamp: '5 hours ago',
      read: false,
    },
    {
      id: 'n-4',
      type: 'system',
      title: 'New login from Chennai',
      body: 'A new sign-in to your account from Chennai, IN on Chrome.',
      timestamp: 'Yesterday',
      read: true,
    },
    {
      id: 'n-5',
      type: 'deal',
      title: 'Wishlist drop alert',
      body: '"Next.js E-Commerce Kit" from your wishlist is now 30% off.',
      timestamp: 'Yesterday',
      read: false,
    },
    {
      id: 'n-6',
      type: 'account',
      title: 'Profile incomplete',
      body: 'Add your phone number to unlock faster checkout.',
      timestamp: '2 days ago',
      read: true,
    },
    {
      id: 'n-7',
      type: 'order',
      title: 'Refund processed',
      body: '₹2,499 refunded to your card ending in 4242.',
      timestamp: '3 days ago',
      read: true,
    },
    {
      id: 'n-8',
      type: 'system',
      title: 'Welcome to MangoBite!',
      body: 'Taare Zameen Par. Explore 5,000+ premium digital assets.',
      timestamp: '1 week ago',
      read: true,
    },
  ])

  const [filter, setFilter] = useState('all')

  const unreadCount = notifs.filter((n) => !n.read).length

  const filtered = useMemo(() => {
    if (filter === 'all') return notifs
    if (filter === 'unread') return notifs.filter((n) => !n.read)
    return notifs.filter((n) => n.type === filter)
  }, [notifs, filter])

  const toggleRead = (id) => {
    setNotifs(notifs.map((n) => (n.id === id ? { ...n, read: !n.read } : n)))
  }

  const markAllRead = () => {
    if (unreadCount === 0) {
      addToast('No unread notifications', 'info')
      return
    }
    setNotifs(notifs.map((n) => ({ ...n, read: true })))
    addToast(`Marked ${unreadCount} as read`, 'success')
  }

  const clearOne = (id, e) => {
    e.stopPropagation()
    setNotifs(notifs.filter((n) => n.id !== id))
    addToast('Notification removed', 'success')
  }

  const filterTabs = [
    { id: 'all', label: 'All', count: notifs.length },
    { id: 'unread', label: 'Unread', count: unreadCount },
    { id: 'order', label: 'Orders', count: notifs.filter((n) => n.type === 'order').length },
    { id: 'deal', label: 'Deals', count: notifs.filter((n) => n.type === 'deal').length },
    { id: 'system', label: 'System', count: notifs.filter((n) => n.type === 'system').length },
  ]

  return (
    <div className="max-w-4xl">
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="font-display font-bold text-3xl text-gradient-mango">Notifications</h2>
            {unreadCount > 0 && (
              <span
                className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest font-bold"
                style={{
                  background: 'rgba(255, 214, 10, 0.15)',
                  color: '#FFD60A',
                  border: '1px solid rgba(255, 214, 10, 0.4)',
                }}
              >
                {unreadCount} new
              </span>
            )}
          </div>
          <p className="text-ink-muted mt-1 text-sm">
            Stay updated on orders, deals, and account activity.
          </p>
        </div>
        <button
          onClick={markAllRead}
          disabled={unreadCount === 0}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-display font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            color: '#00F0FF',
            border: '1px solid rgba(0, 240, 255, 0.4)',
            background: 'transparent',
          }}
          onMouseEnter={(e) => {
            if (unreadCount > 0) e.currentTarget.style.background = 'rgba(0, 240, 255, 0.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <CircleCheck size={14} strokeWidth={2.5} />
          Mark all read
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterTabs.map((tab) => {
          const isActive = filter === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className="px-3.5 py-2 rounded-lg text-xs font-display font-semibold transition-all flex items-center gap-2"
              style={{
                background: isActive ? 'rgba(0, 240, 255, 0.12)' : 'rgba(19, 19, 31, 0.6)',
                border: `1px solid ${isActive ? '#00F0FF' : 'rgba(35, 35, 58, 1)'}`,
                color: isActive ? '#00F0FF' : '#9A9AB5',
              }}
            >
              {tab.label}
              <span
                className="text-[9px] font-mono px-1.5 py-0.5 rounded"
                style={{
                  background: isActive ? 'rgba(0, 240, 255, 0.15)' : 'rgba(35, 35, 58, 1)',
                  color: isActive ? '#00F0FF' : '#5E5E7A',
                }}
              >
                {tab.count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Notification list */}
      {filtered.length === 0 ? (
        <div
          className="p-12 rounded-xl text-center"
          style={{
            background: 'rgba(19, 19, 31, 0.5)',
            border: '1px dashed rgba(35, 35, 58, 1)',
          }}
        >
          <BellOff size={32} className="mx-auto text-ink-dim mb-3" strokeWidth={1.5} />
          <h3 className="font-display font-semibold text-ink mb-1">All caught up!</h3>
          <p className="text-sm text-ink-muted">
            {filter === 'unread'
              ? "You've read everything. Nice work."
              : 'No notifications in this category.'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <AnimatePresence>
            {filtered.map((n) => (
              <NotificationRow
                key={n.id}
                notif={n}
                onClick={() => toggleRead(n.id)}
                onDelete={(e) => clearOne(n.id, e)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}

function NotificationRow({ notif, onClick, onDelete }) {
  // Icon + accent color per notification type
  const meta = {
    order: { Icon: ShoppingBag, accent: '#FFD60A', label: 'Order' },
    deal: { Icon: Tag, accent: '#B026FF', label: 'Deal' },
    system: { Icon: Shield, accent: '#00F0FF', label: 'System' },
    account: { Icon: User, accent: '#00F0FF', label: 'Account' },
  }[notif.type] || { Icon: Bell, accent: '#9A9AB5', label: 'Notice' }

  const { Icon, accent, label } = meta

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16, height: 0, marginTop: 0, marginBottom: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className="group relative p-4 rounded-xl flex items-start gap-4 transition-all cursor-pointer"
      style={{
        background: notif.read ? 'rgba(19, 19, 31, 0.6)' : 'rgba(255, 214, 10, 0.04)',
        border: `1px solid ${notif.read ? 'rgba(35, 35, 58, 1)' : 'rgba(255, 214, 10, 0.2)'}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = accent + '50'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = notif.read ? 'rgba(35, 35, 58, 1)' : 'rgba(255, 214, 10, 0.2)'
      }}
    >
      {/* Unread indicator dot */}
      {!notif.read && (
        <span
          className="absolute top-4 right-4 w-2 h-2 rounded-full"
          style={{
            background: '#FFD60A',
            boxShadow: '0 0 8px rgba(255, 214, 10, 0.8)',
          }}
          aria-label="Unread"
        />
      )}

      {/* Icon */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: `${accent}15`,
          border: `1px solid ${accent}40`,
        }}
      >
        <Icon size={16} style={{ color: accent }} strokeWidth={2} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pr-4">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span
            className="text-[9px] font-mono uppercase tracking-widest"
            style={{ color: accent }}
          >
            {label}
          </span>
          <span className="text-[10px] font-mono text-ink-dim">• {notif.timestamp}</span>
        </div>
        <div className={`font-display font-semibold text-sm mt-1 ${notif.read ? 'text-ink-muted' : 'text-ink'}`}>
          {notif.title}
        </div>
        <p className="text-xs text-ink-muted mt-1 leading-relaxed">{notif.body}</p>
      </div>

      {/* Delete button (visible on hover) */}
      <button
        onClick={onDelete}
        className="opacity-0 group-hover:opacity-100 w-8 h-8 rounded-lg flex items-center justify-center text-ink-dim hover:text-red-400 hover:bg-red-400/10 transition-all flex-shrink-0"
        title="Remove this notification"
        aria-label="Remove notification"
      >
        <Trash2 size={13} strokeWidth={2} />
      </button>
    </motion.div>
  )
}
