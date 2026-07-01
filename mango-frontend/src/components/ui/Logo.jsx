import logoImage from '../../assets/mangobite-logo.png'

export default function Logo({ size = 'md', showTagline = true }) {
  const sizes = {
    sm: { icon: 36, text: 'text-base', tagline: 'text-xs' },
    md: { icon: 52, text: 'text-2xl', tagline: 'text-sm' },
    lg: { icon: 80, text: 'text-4xl', tagline: 'text-xl' },
    xl: { icon: 110, text: 'text-5xl', tagline: 'text-2xl' },
  }

  const s = sizes[size]

  return (
    <div className="flex items-center gap-2.5 group">
      {/* Mango logo image */}
      <div
        className="relative flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105 flex-shrink-0"
        style={{
          width: s.icon,
          height: s.icon,
          filter:
            'drop-shadow(0 0 16px rgba(255, 168, 0, 0.55)) drop-shadow(0 0 32px rgba(255, 214, 10, 0.2))',
        }}
      >
        <img
          src={logoImage}
          alt="MangoBite logo"
          className="w-full h-full object-contain select-none"
          loading="eager"
          draggable="false"
        />
      </div>

      {/* Brand name + handwritten tagline */}
      <div className="flex flex-col leading-none">
        <span className={`font-display font-bold ${s.text} text-gradient-mango`}>
          MangoBite
        </span>
        {showTagline && (
          <span
            className={`font-hand ${s.tagline} text-mango leading-none mt-0.5 opacity-90`}
            style={{
              fontWeight: 500,
              letterSpacing: '0.02em',
              textShadow: '0 0 8px rgba(255, 214, 10, 0.3)',
            }}
          >
            Taare Zameen Par
          </span>
        )}
      </div>
    </div>
  )
}
