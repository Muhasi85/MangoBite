export default function GlowOrb({ color = 'cyan', size = 400, className = '', style = {} }) {
  const colors = {
    cyan: 'rgba(0, 240, 255, 0.18)',
    mango: 'rgba(255, 214, 10, 0.18)',
    purple: 'rgba(176, 38, 255, 0.18)',
  }

  return (
    <div
      data-glow-orb="true"
      className={`absolute rounded-full pointer-events-none animate-float glow-orb ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${colors[color]} 0%, transparent 70%)`,
        filter: 'blur(40px)',
        ...style,
      }}
    />
  )
}
