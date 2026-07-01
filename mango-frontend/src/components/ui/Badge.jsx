export default function Badge({ children, variant = 'cyan', className = '', icon: Icon }) {
  const variants = {
    cyan: 'bg-cyan-neon/10 text-cyan-neon border-cyan-neon/30',
    mango: 'bg-mango/10 text-mango border-mango/30',
    purple: 'bg-purple-neon/10 text-purple-neon border-purple-neon/30',
    success: 'bg-green-500/10 text-green-400 border-green-500/30',
    danger: 'bg-red-500/10 text-red-400 border-red-500/30',
    muted: 'bg-bg-elevated text-ink-muted border-bg-border',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider border ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={12} strokeWidth={2.5} />}
      {children}
    </span>
  )
}
