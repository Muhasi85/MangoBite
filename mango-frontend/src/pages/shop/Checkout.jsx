import { useState, useEffect } from 'react'
import { Link, useNavigate, Navigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight, Home as HomeIcon, ShoppingBag, User, Mail, Phone, MapPin,
  CreditCard, Wallet, Building2, Smartphone, Check, Shield, ArrowRight,
  Lock, Sparkles, Zap, ChevronLeft, Award
} from 'lucide-react'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/layout/Footer'
import GlowOrb from '../../components/effects/GlowOrb'
import Badge from '../../components/ui/Badge'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useDispatch, useSelector } from 'react-redux'
import { createOrder, createPaymentStart, OrderCreateFailure, OrderCreateSuccess } from '../../Redux/user/PaymentSlice'
import { message } from 'antd'

const steps = [
  { id: 'info', label: 'Your Info', icon: User },
  { id: 'payment', label: 'Payment', icon: CreditCard },
  { id: 'review', label: 'Review', icon: Check },
]

const paymentMethods = [
  { id: 'upi', label: 'UPI', icon: Smartphone, desc: 'Google Pay, PhonePe, Paytm', color: '#00F0FF' },
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, Mastercard, RuPay', color: '#FFD60A' },
  { id: 'netbanking', label: 'Net Banking', icon: Building2, desc: 'All major Indian banks', color: '#B026FF' },
  { id: 'wallet', label: 'Wallet', icon: Wallet, desc: 'Paytm, Amazon Pay, Mobikwik', color: '#00F0FF' },
]

export default function Checkout() {

  const dispatch = useDispatch();
  const {currentuser} = useSelector(state=>state.user);
  //console.log("currentuser : ",currentuser);
  const RAZORPAY_KEY_ID = "rzp_test_Stc1Cx3VOtPb20"
  const navigate = useNavigate()
  const location = useLocation()
  const { items, subtotal, tax, total, totalItems, clear } = useCart()
  const { user, isAuthed } = useAuth()
  const toast = useToast()
  const [activeStep, setActiveStep] = useState('info')
  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [processing, setProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [loading, setLoading ] = useState(false)

  useEffect(() => {
    if (!currentuser && !showSuccess) {
      toast.info('Please log in', 'Log in to complete your purchase', { duration: 3000 })
    }
  }, [currentuser, showSuccess])

  if (!currentuser && !showSuccess) {
    return <Navigate to="/login" state={{ from: location.pathname, intent: 'checkout' }} replace />
  }

  const cart = localStorage.getItem("mangobite_cart_v1");
  const cartItems = JSON.parse(cart);
  //console.log("cartItems : ",cartItems);

  const totalPrice = cartItems.reduce((total ,item)=> {
     return total + (item.price * item.qty)
    }, 0 );

    //console.log("total Price  : ", totalPrice);

  const nameParts = currentuser?.username?.split(' ') || ['', '']
  const [info, setInfo] = useState({
    firstName: nameParts[0] || '',
    lastName: nameParts.slice(1).join(' ') || '',
    email: currentuser?.email || '',
    phone: currentuser?.phoneNumber || '',
    address: currentuser?.Address || '',
    city: currentuser?.City || '',
    state: currentuser?.State || '',
    pincode: currentuser?.Pincode || '',
    saveAddress: true,
  })

  const updateField = (k, v) => setInfo((prev) => ({ ...prev, [k]: v }))

  const canProceedToPayment = info.firstName && info.lastName && info.email && info.phone
  const canProceedToReview = !!paymentMethod
  const stepIndex = steps.findIndex((s) => s.id === activeStep)

    const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log(" i am trying to clicking ...");
    dispatch(createOrder());
    try {
      console.log(total);
      const res = await fetch(`/api/payments/create-order/${total}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentAmount: total,
          cartItems: cartItems.map((item) => ({
            productId: item?.id,
            productName: item?.name,
            price: item?.price,
            // imageUrl: item.productImgUrl[0],
            quantity: item?.qty,
          })),
        }),
        credentials: "include",
      });
      const data = await res.json();
      if (data.success == false) {
        console.log(data.errMessage);
        setLoading(false);
        dispatch(OrderCreateFailure());
        return;
      }
      console.log(data);
      setLoading(false);
      dispatch(OrderCreateSuccess(data));
      
      openRazorpay(data.body);
    } catch (err) {
      dispatch(OrderCreateFailure(err.message));
      setLoading(false);
      console.log(err.message);
    }
  };

  const openRazorpay = (orderData) => {
    dispatch(createPaymentStart());
    const options = {
      key: RAZORPAY_KEY_ID,
      amount: orderData.amount,
      currency: orderData.currency,
      order_id: orderData.orderId,

      name: "MangoBite",
      description: "Order Payment",

      method: {
        upi: true,
      },
      handler: function (response) {
        navigate("/payment-pending", {
          state: { orderId: response.razorpay_order_id },
        });
      },
      modal: {
        ondismiss: () => {
          navigate("/payment-pending", {
            state: { orderId },
          });
        },
      },

      // handler: function (response) {
      //   verifyPayment(response);
      // },

      prefill: {
        contact: currentuser?.phoneNumber,
      },

      theme: {
        color: "#f59e0b",
      },
    };
    if (!window.Razorpay) {
       message.info("Razorpay SDK not loaded");
       return;
    }
    const rzp = new window.Razorpay(options);
    rzp.open();
  };


  if (items.length === 0 && !showSuccess) {
    return (
      <div className="min-h-screen bg-bg-base">
        <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none" />
        <Navbar />
        <section className="max-w-3xl mx-auto px-6 py-32 text-center">
          <ShoppingBag size={48} className="text-ink-dim mx-auto mb-4" />
          <h1 className="font-display font-bold text-3xl text-ink">Your cart is empty</h1>
          <p className="text-ink-muted mt-2">Add items to your cart before checking out.</p>
          <Link
            to="/category/all"
            className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-lg font-display font-bold text-bg-base"
            style={{ background: 'linear-gradient(135deg, #FFD60A, #F2B807)' }}
          >
            Start Shopping
            <ArrowRight size={16} strokeWidth={2.5} />
          </Link>
        </section>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg-base relative overflow-hidden">
      <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none" />
      <GlowOrb color="purple" size={500} style={{ top: '10%', left: '-100px' }} />
      <GlowOrb color="cyan" size={400} style={{ top: '40%', right: '-100px', animationDelay: '2s' }} />

      <div className="relative z-10">
        <Navbar />

        <section className="max-w-7xl mx-auto px-6 pt-8 pb-12">
          <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-ink-muted">
            <Link to="/" className="flex items-center gap-1 hover:text-cyan-neon transition-colors">
              <HomeIcon size={12} />
              Home
            </Link>
            <ChevronRight size={12} className="text-ink-dim" />
            <Link to="/cart" className="hover:text-cyan-neon transition-colors">Cart</Link>
            <ChevronRight size={12} className="text-ink-dim" />
            <span className="text-cyan-neon">Checkout</span>
          </nav>

          <div className="mt-6">
            <Badge variant="purple" icon={Lock}>Secure Checkout</Badge>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-gradient-mango leading-tight mt-4">
              Checkout
            </h1>
          </div>

          {/* Stepper */}
          <div className="mt-10 flex items-center justify-center md:justify-start gap-2 md:gap-4">
            {steps.map((step, idx) => {
              const Icon = step.icon
              const isActive = activeStep === step.id
              const isComplete = idx < stepIndex
              return (
                <div key={step.id} className="flex items-center gap-2 md:gap-4">
                  <button
                    onClick={() => {
                      if (idx <= stepIndex) setActiveStep(step.id)
                    }}
                    className="flex items-center gap-2 md:gap-3"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200"
                      style={{
                        background: isActive
                          ? 'linear-gradient(135deg, #FFD60A, #F2B807)'
                          : isComplete
                            ? 'rgba(0, 230, 118, 0.15)'
                            : 'rgba(19, 19, 31, 0.85)',
                        border: isComplete
                          ? '1px solid rgba(0, 230, 118, 0.5)'
                          : isActive
                            ? '1px solid #FFD60A'
                            : '1px solid rgba(35, 35, 58, 1)',
                        boxShadow: isActive ? '0 0 20px rgba(255, 214, 10, 0.5)' : 'none',
                      }}
                    >
                      {isComplete ? (
                        <Check size={16} className="text-green-400" strokeWidth={3} />
                      ) : (
                        <Icon size={16} strokeWidth={2.5} className={isActive ? 'text-bg-base' : 'text-ink-muted'} />
                      )}
                    </div>
                    <div className="hidden md:flex flex-col items-start">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">
                        Step {idx + 1}
                      </span>
                      <span className={`font-display font-bold text-sm ${isActive ? 'text-mango' : isComplete ? 'text-green-400' : 'text-ink-muted'}`}>
                        {step.label}
                      </span>
                    </div>
                  </button>
                  {idx < steps.length - 1 && (
                    <div
                      className="w-8 md:w-16 h-px"
                      style={{
                        background: isComplete
                          ? 'linear-gradient(90deg, rgba(0, 230, 118, 0.5), rgba(35, 35, 58, 1))'
                          : 'rgba(35, 35, 58, 1)',
                      }}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
            {/* LEFT: Active step */}
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  {activeStep === 'info' && (
                    <InfoStep
                      info={info}
                      updateField={updateField}
                      onNext={() => setActiveStep('payment')}
                      canProceed={canProceedToPayment}
                    />
                  )}
                  {activeStep === 'payment' && (
                    <PaymentStep
                      paymentMethod={paymentMethod}
                      setPaymentMethod={setPaymentMethod}
                      onBack={() => setActiveStep('info')}
                      onNext={() => setActiveStep('review')}
                      canProceed={canProceedToReview}
                    />
                  )}
                  {activeStep === 'review' && (
                    <ReviewStep
                      info={info}
                      paymentMethod={paymentMethods.find((p) => p.id === paymentMethod)}
                      items={items}
                      onBack={() => setActiveStep('payment')}
                      onPlace={handlePlaceOrder}
                      processing={processing}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT: Order summary */}
            <aside>
              <div className="lg:sticky lg:top-24 space-y-4">
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: 'rgba(19, 19, 31, 0.85)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(35, 35, 58, 1)',
                  }}
                >
                  <div
                    className="h-1"
                    style={{ background: 'linear-gradient(90deg, #00F0FF, #FFD60A, #B026FF)' }}
                  />
                  <div className="p-5">
                    <h3 className="font-display font-bold text-lg text-ink mb-4">Order Summary</h3>

                    {/* Mini items list */}
                    <div className="space-y-3 mb-4 max-h-64 overflow-y-auto pr-1">
                      {items.map((item) => (
                        <div key={item.id} className="flex gap-3 text-sm">
                          <div
                            className="w-12 h-12 rounded-lg flex-shrink-0 relative overflow-hidden"
                            style={{ background: `linear-gradient(135deg, ${item.theme?.from || '#00F0FF'}, ${item.theme?.to || '#B026FF'})` }}
                          >
                            <div className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-bg-base text-mango text-[9px] font-bold flex items-center justify-center">
                              {item.qty}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-display font-semibold text-ink text-xs line-clamp-1">{item.title}</div>
                            <div className="text-[10px] text-ink-muted">by {item.seller}</div>
                          </div>
                          <div className="font-display font-bold text-mango text-sm whitespace-nowrap">
                            ₹{(item.price * item.qty).toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-bg-border pt-4 space-y-2.5 text-sm">
                      <Row label={`Subtotal (${totalItems} items)`} value={`₹${subtotal.toLocaleString()}`} />
                      <Row label="GST (18%)" value={`₹${tax.toLocaleString()}`} />
                    </div>

                    <div className="border-t border-bg-border mt-4 pt-4 flex items-baseline justify-between">
                      <span className="font-display font-bold text-ink">Total</span>
                      <span className="font-display font-bold text-3xl text-mango">
                        ₹{total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className="rounded-2xl p-4 space-y-2.5"
                  style={{
                    background: 'rgba(19, 19, 31, 0.6)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(35, 35, 58, 1)',
                  }}
                >
                  <TrustRow icon={Shield} text="256-bit SSL encryption" color="#00F0FF" />
                  <TrustRow icon={Lock} text="Your data is never shared" color="#FFD60A" />
                  <TrustRow icon={Award} text="30-day money back guarantee" color="#B026FF" />
                </div>
              </div>
            </aside>
          </div>
        </section>

        <Footer />
      </div>

      {/* Success overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6"
            style={{ background: 'rgba(7, 7, 12, 0.9)', backdropFilter: 'blur(8px)' }}
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', damping: 18 }}
              className="relative rounded-3xl p-10 max-w-md w-full text-center overflow-hidden"
              style={{
                background: 'rgba(19, 19, 31, 0.95)',
                border: '1px solid rgba(0, 230, 118, 0.5)',
                boxShadow: '0 20px 80px rgba(0, 230, 118, 0.3)',
              }}
            >
              <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
              <GlowOrb color="cyan" size={300} style={{ top: '-100px', right: '-100px' }} />
              <GlowOrb color="mango" size={250} style={{ bottom: '-80px', left: '-80px' }} />

              <div className="relative">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12, delay: 0.2 }}
                  className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6"
                  style={{
                    background: 'linear-gradient(135deg, #00E676, #00C853)',
                    boxShadow: '0 0 40px rgba(0, 230, 118, 0.5)',
                  }}
                >
                  <Check size={36} className="text-white" strokeWidth={3} />
                </motion.div>
                <h2 className="font-display font-bold text-3xl text-gradient-mango leading-tight">
                  Order Placed!
                </h2>
                <p className="text-ink-muted mt-3">
                  Your order is confirmed. Download links and receipt have been emailed to{' '}
                  <span className="text-cyan-neon">{info.email}</span>.
                </p>
                <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-6">
                  Redirecting to homepage...
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function InfoStep({ info, updateField, onNext, canProceed }) {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(19, 19, 31, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(35, 35, 58, 1)',
      }}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: 'rgba(0, 240, 255, 0.15)',
              border: '1px solid rgba(0, 240, 255, 0.4)',
            }}
          >
            <User size={18} className="text-cyan-neon" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-ink">Your Information</h2>
            <p className="text-xs text-ink-muted mt-0.5">We need a few details to deliver your downloads.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="First Name" required>
            <input
              value={info.firstName}
              onChange={(e) => updateField('firstName', e.target.value)}
              placeholder="First Name"
              autoComplete="given-name"
              className="checkout-input"
            />
          </Field>
          <Field label="Last Name" required>
            <input
              value={info.lastName}
              onChange={(e) => updateField('lastName', e.target.value)}
              placeholder="Last Name"
              autoComplete="family-name"
              className="checkout-input"
            />
          </Field>
          <Field label="Email Address" required icon={Mail}>
            <input
              type="email"
              value={info.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="Email"
              autoComplete="email"
              className="checkout-input checkout-input-with-icon"
            />
          </Field>
          <Field label="Phone Number" required icon={Phone}>
            <input
              type="tel"
              value={info.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="Phone Number"
              autoComplete="tel"
              className="checkout-input checkout-input-with-icon"
            />
          </Field>
        </div>

        <div className="mt-8 flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: 'rgba(255, 214, 10, 0.15)',
              border: '1px solid rgba(255, 214, 10, 0.4)',
            }}
          >
            <MapPin size={18} className="text-mango" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-ink">Billing Address</h2>
            <p className="text-xs text-ink-muted mt-0.5">For invoice and GST records (optional for digital products).</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Field label="Street Address">
              <input
                value={info.address}
                onChange={(e) => updateField('address', e.target.value)}
                placeholder="Street Address"
                autoComplete="street-address"
                className="checkout-input"
              />
            </Field>
          </div>
          <Field label="City">
            <input
              value={info.city}
              onChange={(e) => updateField('city', e.target.value)}
              placeholder="City"
              autoComplete="address-level2"
              className="checkout-input"
            />
          </Field>
          <Field label="State">
            <input
              value={info.state}
              onChange={(e) => updateField('state', e.target.value)}
              placeholder="State"
              autoComplete="address-level1"
              className="checkout-input"
            />
          </Field>
          <Field label="Pincode">
            <input
              value={info.pincode}
              onChange={(e) => updateField('pincode', e.target.value)}
              placeholder="Pincode"
              autoComplete="postal-code"
              className="checkout-input"
            />
          </Field>
        </div>

        <label className="flex items-center gap-2.5 mt-6 cursor-none">
          <input
            type="checkbox"
            checked={info.saveAddress}
            onChange={(e) => updateField('saveAddress', e.target.checked)}
            className="w-4 h-4 accent-cyan-neon"
          />
          <span className="text-sm text-ink-muted">Save this address for future orders</span>
        </label>

        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`w-full mt-8 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-display font-bold transition-all duration-300 ${canProceed ? '' : 'checkout-continue-disabled'}`}
          style={
            canProceed
              ? {
                  background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
                  color: '#07070C',
                }
              : { cursor: 'not-allowed' }
          }
          onMouseEnter={(e) => {
            if (canProceed) e.currentTarget.style.boxShadow = '0 0 24px rgba(255, 214, 10, 0.5)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          Continue to Payment
          <ArrowRight size={16} strokeWidth={2.5} />
        </button>
      </div>

      <style>{`
        .checkout-input {
          width: 100%;
          background: rgba(19, 19, 31, 0.6);
          border: 1px solid rgba(35, 35, 58, 1);
          border-radius: 10px;
          padding: 12px 14px;
          color: #F5F5FA;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          line-height: 1.4;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          -webkit-appearance: none;
          appearance: none;
        }
        .checkout-input-with-icon {
          padding-left: 44px;
        }
        .checkout-input::placeholder {
          color: #5E5E7A;
          opacity: 1;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
        }
        .checkout-input:focus {
          border-color: #00F0FF;
          box-shadow: 0 0 0 3px rgba(0, 240, 255, 0.1);
        }
        /* Kill browser autofill yellow/white bg */
        .checkout-input:-webkit-autofill,
        .checkout-input:-webkit-autofill:hover,
        .checkout-input:-webkit-autofill:focus,
        .checkout-input:-webkit-autofill:active {
          -webkit-text-fill-color: #F5F5FA !important;
          -webkit-box-shadow: 0 0 0 1000px rgba(19, 19, 31, 1) inset !important;
          box-shadow: 0 0 0 1000px rgba(19, 19, 31, 1) inset !important;
          caret-color: #F5F5FA;
          transition: background-color 5000s ease-in-out 0s;
        }
        .checkout-input:-webkit-autofill::first-line {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #F5F5FA;
        }

        /* ─── Light theme overrides ─── */
        html.light .checkout-input {
          background: #FFFFFF;
          border: 1px solid #D9D9C9;
          color: #0F0F1A;
        }
        html.light .checkout-input::placeholder {
          color: #8B8B7C;
        }
        html.light .checkout-input:focus {
          border-color: #008A99;
          box-shadow: 0 0 0 3px rgba(0, 138, 153, 0.15);
        }
        html.light .checkout-input:-webkit-autofill,
        html.light .checkout-input:-webkit-autofill:hover,
        html.light .checkout-input:-webkit-autofill:focus,
        html.light .checkout-input:-webkit-autofill:active {
          -webkit-text-fill-color: #0F0F1A !important;
          -webkit-box-shadow: 0 0 0 1000px #FFFFFF inset !important;
          box-shadow: 0 0 0 1000px #FFFFFF inset !important;
          caret-color: #0F0F1A;
        }
        html.light .checkout-input:-webkit-autofill::first-line {
          color: #0F0F1A;
        }

        /* ─── Continue button — disabled state ─── */
        .checkout-continue-disabled {
          background: rgba(35, 35, 58, 0.6);
          color: #5E5E7A;
        }
        html.light .checkout-continue-disabled {
          background: #F2F0E6;
          color: #8B8B7C;
          border: 1px solid #D9D9C9;
        }
      `}</style>
    </div>
  )
}

function PaymentStep({ paymentMethod, setPaymentMethod, onBack, onNext, canProceed }) {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(19, 19, 31, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(35, 35, 58, 1)',
      }}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: 'rgba(176, 38, 255, 0.15)',
              border: '1px solid rgba(176, 38, 255, 0.4)',
            }}
          >
            <CreditCard size={18} className="text-purple-neon" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-ink">Payment Method</h2>
            <p className="text-xs text-ink-muted mt-0.5">All transactions are processed securely through Razorpay.</p>
          </div>
        </div>

        <div className="space-y-3">
          {paymentMethods.map((method) => {
            const Icon = method.icon
            const isSelected = paymentMethod === method.id
            return (
              <button
                key={method.id}
                onClick={() => setPaymentMethod(method.id)}
                className="w-full text-left p-4 rounded-xl border transition-all duration-200"
                style={{
                  background: isSelected ? `${method.color}10` : 'rgba(19, 19, 31, 0.6)',
                  borderColor: isSelected ? method.color : 'rgba(35, 35, 58, 1)',
                }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${method.color}15`,
                      border: `1px solid ${method.color}40`,
                    }}
                  >
                    <Icon size={20} style={{ color: method.color }} strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <div className="font-display font-bold text-ink">{method.label}</div>
                    <div className="text-xs text-ink-muted mt-0.5">{method.desc}</div>
                  </div>
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200"
                    style={{
                      background: isSelected ? method.color : 'transparent',
                      border: `2px solid ${isSelected ? method.color : 'rgba(35, 35, 58, 1)'}`,
                    }}
                  >
                    {isSelected && <Check size={12} className="text-bg-base" strokeWidth={3} />}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        <div className="mt-8 flex flex-col-reverse sm:flex-row gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-semibold text-sm border border-bg-border text-ink-muted hover:text-ink hover:border-ink-dim transition-all duration-200"
          >
            <ChevronLeft size={16} strokeWidth={2.5} />
            Back
          </button>
          <button
            onClick={onNext}
            disabled={!canProceed}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
              color: '#07070C',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 24px rgba(255, 214, 10, 0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Review Order
            <ArrowRight size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  )
}

function ReviewStep({ info, paymentMethod, items, onBack, onPlace, processing }) {
  const PIcon = paymentMethod.icon
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(19, 19, 31, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(35, 35, 58, 1)',
      }}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: 'rgba(0, 230, 118, 0.15)',
              border: '1px solid rgba(0, 230, 118, 0.4)',
            }}
          >
            <Check size={18} className="text-green-400" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-ink">Review Your Order</h2>
            <p className="text-xs text-ink-muted mt-0.5">Almost there. Confirm your details below.</p>
          </div>
        </div>

        {/* Contact summary */}
        <SummaryBlock title="Contact">
          <div className="text-sm text-ink">{info.firstName} {info.lastName}</div>
          <div className="text-xs text-ink-muted mt-1">{info.email}</div>
          <div className="text-xs text-ink-muted">{info.phone}</div>
        </SummaryBlock>

        {info.address && (
          <SummaryBlock title="Billing Address">
            <div className="text-sm text-ink">{info.address}</div>
            <div className="text-xs text-ink-muted mt-1">{info.city}, {info.state} {info.pincode}</div>
          </SummaryBlock>
        )}

        <SummaryBlock title="Payment Method">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                background: `${paymentMethod.color}15`,
                border: `1px solid ${paymentMethod.color}40`,
              }}
            >
              <PIcon size={16} style={{ color: paymentMethod.color }} strokeWidth={2} />
            </div>
            <div>
              <div className="text-sm font-display font-semibold text-ink">{paymentMethod.label}</div>
              <div className="text-xs text-ink-muted">{paymentMethod.desc}</div>
            </div>
          </div>
        </SummaryBlock>

        <SummaryBlock title={`Items (${items.length})`}>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm">
                <span className="text-ink truncate flex-1 mr-3">
                  {item.title} <span className="text-ink-dim">×{item.qty}</span>
                </span>
                <span className="text-ink-muted whitespace-nowrap">₹{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </SummaryBlock>

        <div
          className="mt-6 p-4 rounded-xl flex items-start gap-3"
          style={{
            background: 'rgba(0, 240, 255, 0.05)',
            border: '1px solid rgba(0, 240, 255, 0.3)',
          }}
        >
          <Sparkles className="text-cyan-neon flex-shrink-0 mt-0.5" size={16} />
          <div className="text-xs text-ink-muted leading-relaxed">
            By placing this order, you agree to MangoBite's{' '}
            <Link to="/terms" className="text-cyan-neon hover:underline">Terms of Service</Link> and{' '}
            <Link to="/privacy" className="text-cyan-neon hover:underline">Privacy Policy</Link>.
            Digital products are delivered instantly to your email.
          </div>
        </div>

        <div className="mt-8 flex flex-col-reverse sm:flex-row gap-3">
          <button
            onClick={onBack}
            disabled={processing}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-semibold text-sm border border-bg-border text-ink-muted hover:text-ink hover:border-ink-dim transition-all duration-200 disabled:opacity-50"
          >
            <ChevronLeft size={16} strokeWidth={2.5} />
            Back
          </button>
          <button
            onClick={onPlace}
            disabled={processing}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-display font-bold transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
              color: '#07070C',
            }}
            onMouseEnter={(e) => {
              if (!processing) e.currentTarget.style.boxShadow = '0 0 32px rgba(255, 214, 10, 0.6)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {processing ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 border-2 border-bg-base/30 border-t-bg-base rounded-full"
                />
                Opening Razorpay...
              </>
            ) : (
              <>
                <Lock size={16} strokeWidth={2.5} />
                Pay Securely
              </>
            )}
          </button>
        </div>

        {/* Razorpay trust strip */}
        <div className="mt-5 flex items-center justify-center gap-2 text-[10px] font-mono uppercase tracking-widest text-ink-dim flex-wrap">
          <Lock size={11} />
          Powered by
          <span
            className="font-bold tracking-wider"
            style={{ color: '#0F70F0' }}
          >
            Razorpay
          </span>
          <span className="text-ink-dim/50">·</span>
          <span>256-bit SSL</span>
          {/* {isTestMode() && (
            <>
              <span className="text-ink-dim/50">·</span>
              <span
                className="font-bold px-1.5 py-0.5 rounded"
                style={{
                  background: 'rgba(255, 214, 10, 0.15)',
                  color: '#FFD60A',
                  border: '1px solid rgba(255, 214, 10, 0.4)',
                }}
              >
                Test Mode
              </span>
            </>
          )} */}
        </div>
      </div>
    </div>
  )
}

function Field({ label, required, icon: Icon, children }) {
  return (
    <div>
      <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1">
        {label}
        {required && <span className="text-mango">*</span>}
      </label>
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            size={15}
            strokeWidth={2}
            className="absolute left-3.5 text-ink-dim pointer-events-none z-10"
          />
        )}
        {children}
      </div>
    </div>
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

function TrustRow({ icon: Icon, text, color }) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{
          background: `${color}15`,
          border: `1px solid ${color}40`,
        }}
      >
        <Icon size={12} style={{ color }} strokeWidth={2} />
      </div>
      <span className="text-ink-muted">{text}</span>
    </div>
  )
}

function SummaryBlock({ title, children }) {
  return (
    <div className="py-4 border-t border-bg-border first:border-t-0 first:pt-0">
      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mb-2.5">
        {title}
      </div>
      {children}
    </div>
  )
}
