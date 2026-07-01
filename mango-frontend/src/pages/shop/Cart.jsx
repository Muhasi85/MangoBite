import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight, Home as HomeIcon, ShoppingBag, Trash2, Plus, Minus,
  Zap, ArrowRight, Shield, Tag, Sparkles, Gift, ShoppingCart, RefreshCw
} from 'lucide-react'
import { useState } from 'react'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/layout/Footer'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import GlowOrb from '../../components/effects/GlowOrb'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function Cart() {
  const { items, removeItem, updateQty, clear, subtotal, savings, tax, total, totalItems } = useCart()
  const navigate = useNavigate()
  const { isAuthed } = useAuth()
  const toast = useToast()
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponError, setCouponError] = useState('')
  const [loading, setLoading] = useState(false);
  const [valid, setValid] = useState(false);

  const handleCheckout = () => {
    if (!isAuthed) {
      toast.info('Please log in', 'You need an account to checkout', { duration: 2500 })
      navigate('/login', { state: { from: '/checkout', intent: 'checkout' } })
      return
    }
    navigate('/checkout')
  }

  const applyCoupon = async(e) => {
    e.preventDefault();
    setLoading(true)
    try{ 
      const code = coupon.trim().toUpperCase();
      const res = await fetch(`/api/coupon/apply/${code}`, {
        method: "GET",
        headers: {
          'Content-Type' : "application/json"  
        },
      })
      const data = await res.json();
      if(data.success == false){
        setLoading(false);
        setCouponError(data.errMessage);
        toast.error(data.errMessage);
        return;
      }
      setLoading(false);
      toast.success('Coupon applied!', 'Discount added to your order', { duration: 2500 })
      console.log(" data : " , data);
    }catch(e){
      setLoading(false);
      message.error(e.message);
    }

  }

  const handleRemove = (id, title) => {
    removeItem(id)
    toast.info('Removed from cart', title, { duration: 2000 })
  }

  const handleClear = () => {
    if (window.confirm('Clear all items from your cart?')) {
      clear()
      toast.info('Cart cleared', 'All items removed', { duration: 2000 })
    }
  }

  const couponDiscount = appliedCoupon ? Math.round(subtotal * (appliedCoupon.discount / 100)) : 0
  const finalTotal = total - couponDiscount

  return (
    <div className="min-h-screen bg-bg-base relative overflow-hidden">
      <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none" />
      <GlowOrb color="mango" size={500} style={{ top: '10%', left: '-100px' }} />
      <GlowOrb color="cyan" size={400} style={{ top: '40%', right: '-100px', animationDelay: '2s' }} />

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
            <span className="text-cyan-neon">Shopping Cart</span>
          </nav>

          <div className="mt-6 flex items-end justify-between flex-wrap gap-4">
            <div>
              <Badge variant="mango" icon={ShoppingCart}>
                {totalItems} {totalItems === 1 ? 'item' : 'items'} in cart
              </Badge>
              <h1 className="font-display font-bold text-4xl md:text-6xl text-gradient-mango leading-tight mt-4">
                Your Cart
              </h1>
            </div>
            {items.length > 0 && (
              <button
                onClick={handleClear}
                className="inline-flex items-center gap-2 text-xs font-display font-semibold text-ink-muted hover:text-red-400 transition-colors duration-200"
              >
                <Trash2 size={14} strokeWidth={2.5} />
                Clear Cart
              </button>
            )}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          {items.length === 0 ? (
            <EmptyCart />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
              {/* LEFT: Items */}
              <div>
                <div className="space-y-3">
                  <AnimatePresence>
                    {items.map((item) => (
                      <CartItem
                        key={item.id}
                        item={item}
                        onRemove={() => handleRemove(item.id, item.title)}
                        onQtyChange={(q) => updateQty(item.id, q)}
                      />
                    ))}
                  </AnimatePresence>
                </div>

                {/* Suggestions / Free shipping bar */}
                <div
                  className="mt-6 p-5 rounded-2xl flex items-center gap-4"
                  style={{
                    background: 'rgba(0, 240, 255, 0.05)',
                    border: '1px solid rgba(0, 240, 255, 0.3)',
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(0, 240, 255, 0.15)',
                      border: '1px solid rgba(0, 240, 255, 0.4)',
                    }}
                  >
                    <Sparkles size={20} className="text-cyan-neon" strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <div className="font-display font-bold text-ink">Add more to unlock bigger savings</div>
                    <p className="text-xs text-ink-muted mt-1">
                      Spend ₹500 more and get an additional 5% off your entire cart automatically.
                    </p>
                  </div>
                  <Link
                    to="/category/all"
                    className="hidden md:inline-flex items-center gap-1.5 text-xs font-display font-semibold text-cyan-neon hover:gap-2.5 transition-all duration-200"
                  >
                    Browse
                    <ArrowRight size={14} strokeWidth={2.5} />
                  </Link>
                </div>

                <Link
                  to="/category/all"
                  className="inline-flex items-center gap-2 mt-6 text-sm font-display font-semibold text-cyan-neon hover:gap-3 transition-all duration-200"
                >
                  <ChevronRight size={14} strokeWidth={2.5} className="rotate-180" />
                  Continue Shopping
                </Link>
              </div>

              {/* RIGHT: Summary */}
              <aside>
                <div className="lg:sticky lg:top-24 space-y-4">
                  {/* Coupon */}
                  <div
                    className="rounded-2xl p-5"
                    style={{
                      background: 'rgba(19, 19, 31, 0.85)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(35, 35, 58, 1)',
                    }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Tag size={14} className="text-mango" />
                      <span className="font-display font-bold text-ink text-sm">Have a coupon?</span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        placeholder="Enter code"
                        className="flex-1 bg-bg-card border border-bg-border rounded-lg px-3 py-2.5 text-sm text-ink placeholder:text-ink-dim outline-none focus:border-cyan-neon transition-colors"
                      />
                      <button
                        onClick={applyCoupon}
                        className="px-4 py-2.5 rounded-lg font-display font-bold text-sm transition-all duration-200"
                        style={{
                          background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
                          color: '#07070C',
                        }}
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && (
                      <div className="text-[11px] text-red-400 mt-2 font-mono">{couponError}</div>
                    )}
                    {appliedCoupon && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 flex items-center justify-between gap-2 p-2.5 rounded-lg"
                        style={{
                          background: 'rgba(0, 230, 118, 0.1)',
                          border: '1px solid rgba(0, 230, 118, 0.4)',
                        }}
                      >
                        <div className="flex items-center gap-2 text-xs">
                          <Gift size={14} className="text-green-400" />
                          <span className="font-mono font-bold text-green-400">{appliedCoupon.code}</span>
                          <span className="text-ink-muted">— {appliedCoupon.label} applied</span>
                        </div>
                        <button
                          onClick={() => { setAppliedCoupon(null); setCoupon('') }}
                          className="text-ink-muted hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={12} />
                        </button>
                      </motion.div>
                    )}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <CouponHint code="MANGO10" onClick={() => setCoupon('MANGO10')} />
                      <CouponHint code="TAARE20" onClick={() => setCoupon('TAARE20')} />
                    </div>
                  </div>

                  {/* Summary */}
                  <div
                    className="rounded-2xl overflow-hidden"
                    style={{
                      background: 'rgba(19, 19, 31, 0.85)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(35, 35, 58, 1)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.3), 0 0 32px rgba(255, 214, 10, 0.15)',
                    }}
                  >
                    <div
                      className="h-1"
                      style={{
                        background: 'linear-gradient(90deg, #FFD60A, #F2B807, #B026FF)',
                      }}
                    />
                    <div className="p-5">
                      <h3 className="font-display font-bold text-lg text-ink mb-4">Order Summary</h3>

                      <div className="space-y-2.5 text-sm">
                        <Row label={`Subtotal (${totalItems} ${totalItems === 1 ? 'item' : 'items'})`} value={`₹${subtotal.toLocaleString()}`} />
                        {savings > 0 && (
                          <Row label="Item Savings" value={`−₹${savings.toLocaleString()}`} valueClass="text-green-400" />
                        )}
                        {appliedCoupon && (
                          <Row
                            label={`Coupon (${appliedCoupon.code})`}
                            value={`−₹${couponDiscount.toLocaleString()}`}
                            valueClass="text-green-400"
                          />
                        )}
                        <Row label="GST (18%)" value={`₹${tax.toLocaleString()}`} />
                      </div>

                      <div className="border-t border-bg-border mt-4 pt-4">
                        <div className="flex items-baseline justify-between">
                          <span className="font-display font-bold text-ink">Total</span>
                          <div className="text-right">
                            <div className="font-display font-bold text-3xl text-mango">
                              ₹{finalTotal.toLocaleString()}
                            </div>
                            {(savings + couponDiscount) > 0 && (
                              <div className="text-[10px] font-mono uppercase tracking-widest text-green-400 mt-0.5">
                                You save ₹{(savings + couponDiscount).toLocaleString()}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={handleCheckout}
                        className="w-full mt-5 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-display font-bold text-bg-base transition-all duration-300"
                        style={{
                          background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow = '0 0 32px rgba(255, 214, 10, 0.5)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow = 'none'
                        }}
                      >
                        {isAuthed ? 'Proceed to Checkout' : 'Log In to Checkout'}
                        <ArrowRight size={16} strokeWidth={2.5} />
                      </button>

                      {!isAuthed && (
                        <div
                          className="mt-3 flex items-start gap-2 p-2.5 rounded-lg"
                          style={{
                            background: 'rgba(0, 240, 255, 0.05)',
                            border: '1px solid rgba(0, 240, 255, 0.2)',
                          }}
                        >
                          <Shield size={12} className="text-cyan-neon flex-shrink-0 mt-0.5" />
                          <span className="text-[11px] text-ink-muted leading-snug">
                            Login required to checkout. Your cart will be saved.
                          </span>
                        </div>
                      )}

                      <div className="flex items-center justify-center gap-2 mt-4 text-[10px] font-mono uppercase tracking-widest text-ink-dim">
                        <Shield size={11} />
                        Secure SSL encrypted checkout
                      </div>
                    </div>
                  </div>

                  {/* Payment icons */}
                  <div
                    className="rounded-2xl p-4 flex items-center justify-center gap-3 flex-wrap"
                    style={{
                      background: 'rgba(19, 19, 31, 0.6)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(35, 35, 58, 1)',
                    }}
                  >
                    {['UPI', 'VISA', 'Mastercard', 'Razorpay', 'GPay'].map((m) => (
                      <span key={m} className="text-[10px] font-mono uppercase tracking-widest text-ink-muted px-2 py-1 rounded border border-bg-border">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          )}
        </section>

        <Footer />
      </div>
    </div>
  )
}

function CartItem({ item, onRemove, onQtyChange }) {
  const theme = item.theme || { from: '#00F0FF', to: '#B026FF' }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -50, transition: { duration: 0.2 } }}
      className="p-4 rounded-2xl flex gap-4"
      style={{
        background: 'rgba(19, 19, 31, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(35, 35, 58, 1)',
      }}
    >
      {/* Thumbnail */}
      <Link
        to={`/product/${item.id}`}
        className="relative w-24 h-24 sm:w-32 sm:h-24 rounded-xl overflow-hidden flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <Zap size={20} className="text-white/80" strokeWidth={2.5} />
        </div>
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <Link
              to={`/product/${item.id}`}
              className="font-display font-bold text-ink line-clamp-1 hover:text-cyan-neon transition-colors"
            >
              {item.title}
            </Link>
            <div className="text-xs text-ink-muted mt-1">
              by <span className="text-ink">{item.seller}</span>
            </div>
            {item.tags && (
              <div className="hidden sm:flex flex-wrap gap-1 mt-2">
                {item.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded border border-bg-border text-ink-muted">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={onRemove}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-ink-muted hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
            aria-label="Remove"
          >
            <Trash2 size={14} strokeWidth={2.5} />
          </button>
        </div>

        {/* Bottom row: qty + price */}
        <div className="flex items-end justify-between gap-3 mt-3">
          {/* Quantity */}
          <div className="inline-flex items-center rounded-lg border border-bg-border bg-bg-card overflow-hidden">
            <button
              onClick={() => onQtyChange(Math.max(1, item.qty - 1))}
              className="w-8 h-8 flex items-center justify-center text-ink-muted hover:text-cyan-neon transition-colors"
              aria-label="Decrease"
              disabled={item.qty === 1}
            >
              <Minus size={12} />
            </button>
            <div className="w-10 text-center font-display font-bold text-sm text-ink">{item.qty}</div>
            <button
              onClick={() => onQtyChange(item.qty + 1)}
              className="w-8 h-8 flex items-center justify-center text-ink-muted hover:text-cyan-neon transition-colors"
              aria-label="Increase"
            >
              <Plus size={12} />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            {item.originalPrice && (
              <div className="text-xs text-ink-dim line-through">
                ₹{(item.originalPrice * item.qty).toLocaleString()}
              </div>
            )}
            <div className="font-display font-bold text-xl text-mango">
              ₹{(item.price * item.qty).toLocaleString()}
            </div>
            {item.qty > 1 && (
              <div className="text-[10px] font-mono text-ink-dim mt-0.5">
                ₹{item.price} each
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function CouponHint({ code, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded border border-mango/30 bg-mango/5 text-mango hover:bg-mango/15 transition-colors"
    >
      Try {code}
    </button>
  )
}

function Row({ label, value, valueClass = 'text-ink' }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-muted">{label}</span>
      <span className={`font-semibold ${valueClass}`}>{value}</span>
    </div>
  )
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto">
      <div
        className="relative w-24 h-24 rounded-2xl flex items-center justify-center mb-6"
        style={{
          background: 'rgba(255, 214, 10, 0.1)',
          border: '1px solid rgba(255, 214, 10, 0.3)',
        }}
      >
        <ShoppingBag size={36} className="text-mango" />
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            boxShadow: '0 0 40px rgba(255, 214, 10, 0.3)',
          }}
        />
      </div>
      <h3 className="font-display font-bold text-3xl text-ink">Your cart is empty</h3>
      <p className="text-ink-muted mt-3">
        Looks like you haven't added anything yet. Browse our marketplace and discover premium templates, plugins, and tools.
      </p>
      <div className="flex flex-wrap gap-3 mt-8 justify-center">
        <Link to="/category/all">
          <Button variant="primary" icon={ShoppingBag}>Browse Marketplace</Button>
        </Link>
        <Link to="/category/trending">
          <Button variant="ghost" icon={Sparkles}>See What's Trending</Button>
        </Link>
      </div>
    </div>
  )
}
