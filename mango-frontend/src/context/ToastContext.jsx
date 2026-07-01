import { createContext, useContext, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, X, AlertCircle, Info, ShoppingCart } from 'lucide-react'

const ToastContext = createContext(null)

let idCounter = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const show = useCallback((opts) => {
    const id = ++idCounter
    const toast = {
      id,
      type: opts.type || 'success',
      title: opts.title || '',
      message: opts.message || '',
      duration: opts.duration ?? 3000,
      thumbnail: opts.thumbnail || null,
    }
    setToasts((prev) => [...prev, toast])
    if (toast.duration > 0) {
      setTimeout(() => remove(id), toast.duration)
    }
    return id
  }, [remove])

  const success = useCallback((title, message, extra = {}) => show({ type: 'success', title, message, ...extra }), [show])
  const error = useCallback((title, message, extra = {}) => show({ type: 'error', title, message, ...extra }), [show])
  const info = useCallback((title, message, extra = {}) => show({ type: 'info', title, message, ...extra }), [show])
  const cart = useCallback((title, message, extra = {}) => show({ type: 'cart', title, message, ...extra }), [show])

  return (
    <ToastContext.Provider value={{ show, success, error, info, cart, remove }}>
      {children}
      <ToastContainer toasts={toasts} onClose={remove} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

const typeConfig = {
  success: {
    icon: Check,
    color: '#00E676',
    bg: 'rgba(0, 230, 118, 0.12)',
    border: 'rgba(0, 230, 118, 0.5)',
    glow: 'rgba(0, 230, 118, 0.35)',
  },
  cart: {
    icon: ShoppingCart,
    color: '#FFD60A',
    bg: 'rgba(255, 214, 10, 0.12)',
    border: 'rgba(255, 214, 10, 0.5)',
    glow: 'rgba(255, 214, 10, 0.35)',
  },
  error: {
    icon: AlertCircle,
    color: '#FF3D71',
    bg: 'rgba(255, 61, 113, 0.12)',
    border: 'rgba(255, 61, 113, 0.5)',
    glow: 'rgba(255, 61, 113, 0.35)',
  },
  info: {
    icon: Info,
    color: '#00F0FF',
    bg: 'rgba(0, 240, 255, 0.12)',
    border: 'rgba(0, 240, 255, 0.5)',
    glow: 'rgba(0, 240, 255, 0.35)',
  },
}

function ToastContainer({ toasts, onClose }) {
  return (
    <div className="fixed top-6 right-6 z-[200] flex flex-col gap-3 pointer-events-none max-w-sm w-[calc(100%-3rem)] md:w-auto">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onClose={() => onClose(toast.id)} />
        ))}
      </AnimatePresence>
    </div>
  )
}

function ToastItem({ toast, onClose }) {
  const cfg = typeConfig[toast.type] || typeConfig.success
  const Icon = cfg.icon

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 60, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.9, transition: { duration: 0.18 } }}
      transition={{ type: 'spring', damping: 22, stiffness: 280 }}
      className="pointer-events-auto relative rounded-xl overflow-hidden min-w-[300px]"
      style={{
        background: 'rgba(14, 14, 24, 0.95)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${cfg.border}`,
        boxShadow: `0 12px 40px rgba(0,0,0,0.4), 0 0 28px ${cfg.glow}`,
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, ${cfg.color}, transparent)` }}
      />

      <div className="flex items-start gap-3 p-4">
        {/* Thumbnail OR icon */}
        {toast.thumbnail ? (
          <div
            className="relative w-12 h-12 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${toast.thumbnail.from}, ${toast.thumbnail.to})` }}
          >
            <Icon size={16} className="text-white" strokeWidth={2.5} />
          </div>
        ) : (
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: cfg.bg,
              border: `1px solid ${cfg.border}`,
            }}
          >
            <Icon size={16} style={{ color: cfg.color }} strokeWidth={2.5} />
          </div>
        )}

        {/* Text */}
        <div className="flex-1 min-w-0 pt-0.5">
          {toast.title && (
            <div className="font-display font-bold text-sm text-ink leading-tight">
              {toast.title}
            </div>
          )}
          {toast.message && (
            <div className="text-xs text-ink-muted leading-snug mt-1">
              {toast.message}
            </div>
          )}
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-ink-dim hover:text-ink hover:bg-bg-elevated transition-colors"
          aria-label="Close"
        >
          <X size={12} strokeWidth={2.5} />
        </button>
      </div>

      {/* Progress bar */}
      {toast.duration > 0 && (
        <motion.div
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: toast.duration / 1000, ease: 'linear' }}
          className="absolute bottom-0 left-0 right-0 h-0.5 origin-left"
          style={{ background: cfg.color }}
        />
      )}
    </motion.div>
  )
}
