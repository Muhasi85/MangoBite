import { motion } from 'framer-motion'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const variants = {
    primary: {
      base: 'text-bg-base font-bold',
      bg: 'linear-gradient(135deg, #FFD60A 0%, #F2B807 100%)',
      hoverShadow: '0 0 32px rgba(255, 214, 10, 0.55), 0 0 64px rgba(255, 214, 10, 0.25)',
    },
    cyan: {
      base: 'text-bg-base font-bold',
      bg: 'linear-gradient(135deg, #00F0FF 0%, #0099FF 100%)',
      hoverShadow: '0 0 32px rgba(0, 240, 255, 0.55), 0 0 64px rgba(0, 240, 255, 0.25)',
    },
    purple: {
      base: 'text-white font-bold',
      bg: 'linear-gradient(135deg, #B026FF 0%, #7A1FCC 100%)',
      hoverShadow: '0 0 32px rgba(176, 38, 255, 0.55), 0 0 64px rgba(176, 38, 255, 0.25)',
    },
    ghost: {
      base: 'text-ink font-semibold border border-bg-border hover:border-cyan-neon hover:text-cyan-neon',
      bg: 'transparent',
      hoverShadow: '0 0 24px rgba(0, 240, 255, 0.3)',
    },
    outline: {
      base: 'text-mango font-semibold border-2 border-mango hover:bg-mango hover:text-bg-base',
      bg: 'transparent',
      hoverShadow: '0 0 24px rgba(255, 214, 10, 0.4)',
    },
  }

  const v = variants[variant]

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`relative inline-flex items-center justify-center gap-2 rounded-lg overflow-hidden transition-shadow duration-300 font-display ${sizes[size]} ${v.base} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      style={{
        background: v.bg,
      }}
      onMouseEnter={(e) => {
        if (!disabled) e.currentTarget.style.boxShadow = v.hoverShadow
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {Icon && iconPosition === 'left' && <Icon size={16} strokeWidth={2.5} />}
      <span className="relative z-10">{children}</span>
      {Icon && iconPosition === 'right' && <Icon size={16} strokeWidth={2.5} />}
      
      {variant === 'primary' && (
        <span 
          className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 2s linear infinite',
          }}
        />
      )}
    </motion.button>
  )
}
