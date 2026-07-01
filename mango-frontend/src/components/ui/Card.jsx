import { motion } from 'framer-motion'

export default function Card({
  children,
  variant = 'default',
  glow = null,
  className = '',
  onClick,
  hoverable = true,
  ...props
}) {
  const glowColors = {
    mango: 'rgba(255, 214, 10, 0.3)',
    cyan: 'rgba(0, 240, 255, 0.3)',
    purple: 'rgba(176, 38, 255, 0.3)',
  }

  const variants = {
    default: 'bg-bg-card border border-bg-border',
    glass: 'glass',
    elevated: 'bg-bg-elevated border border-bg-border',
    outline: 'bg-transparent border border-bg-border',
  }

  return (
    <motion.div
      whileHover={hoverable ? { y: -4, transition: { duration: 0.2 } } : {}}
      onClick={onClick}
      className={`relative rounded-2xl p-6 transition-all duration-300 ${variants[variant]} ${className} ${onClick ? 'cursor-none' : ''}`}
      onMouseEnter={(e) => {
        if (glow && hoverable) {
          e.currentTarget.style.boxShadow = `0 0 32px ${glowColors[glow]}, 0 0 64px ${glowColors[glow].replace('0.3', '0.15')}`
          e.currentTarget.style.borderColor = glow === 'mango' ? '#FFD60A' : glow === 'cyan' ? '#00F0FF' : '#B026FF'
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = ''
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
