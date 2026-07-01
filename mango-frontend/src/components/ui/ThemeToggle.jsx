import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle({ size = 'md' }) {
  const { theme, toggleTheme, isDark } = useTheme()

  const sizes = {
    sm: { box: 32, icon: 14 },
    md: { box: 40, icon: 16 },
    lg: { box: 48, icon: 20 },
  }
  const s = sizes[size]

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="relative flex items-center justify-center rounded-lg border transition-all duration-300 overflow-hidden group"
      style={{
        width: s.box,
        height: s.box,
        borderColor: 'var(--bg-border)',
        background: 'var(--bg-card)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = isDark ? '#00F0FF' : '#E59A00'
        e.currentTarget.style.boxShadow = isDark
          ? '0 0 16px rgba(0, 240, 255, 0.3)'
          : '0 0 16px rgba(229, 154, 0, 0.4)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = ''
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Background glow animation */}
      <motion.div
        animate={{
          background: isDark
            ? 'radial-gradient(circle, rgba(0, 240, 255, 0.15), transparent 70%)'
            : 'radial-gradient(circle, rgba(229, 154, 0, 0.2), transparent 70%)',
        }}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Icon swap with rotate + scale animation */}
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="moon"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute"
          >
            <Moon
              size={s.icon}
              strokeWidth={2.2}
              style={{ color: '#00F0FF', filter: 'drop-shadow(0 0 6px rgba(0, 240, 255, 0.4))' }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute"
          >
            <Sun
              size={s.icon}
              strokeWidth={2.2}
              style={{ color: '#E59A00', filter: 'drop-shadow(0 0 6px rgba(229, 154, 0, 0.4))' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  )
}
