import { useState } from 'react'

/**
 * Marquee — infinite horizontal scroll, pauses when any child is hovered.
 *
 * Props:
 *   children       array of items (will be duplicated for seamless loop)
 *   speed          seconds for one full pass (default 40)
 *   direction      'left' (default) or 'right'
 *   gap            tailwind gap between items (default 'gap-4')
 *   className      extra wrapper classes
 *   pauseOnHover   pause when any item is hovered (default true)
 *   fadeEdges      fade left/right edges into background (default true)
 */
export default function Marquee({
  children,
  speed = 40,
  direction = 'left',
  gap = 'gap-4',
  className = '',
  pauseOnHover = true,
  fadeEdges = true,
}) {
  const [isPaused, setIsPaused] = useState(false)
  const items = Array.isArray(children) ? children : [children]
  // Duplicate the items for seamless looping
  const duplicated = [...items, ...items]

  return (
    <div
      className={`marquee-wrapper relative overflow-hidden ${className}`}
      style={{
        // Fade left/right edges so items appear to enter/exit smoothly
        maskImage: fadeEdges
          ? 'linear-gradient(90deg, transparent 0, #000 80px, #000 calc(100% - 80px), transparent 100%)'
          : 'none',
        WebkitMaskImage: fadeEdges
          ? 'linear-gradient(90deg, transparent 0, #000 80px, #000 calc(100% - 80px), transparent 100%)'
          : 'none',
      }}
      onMouseEnter={pauseOnHover ? () => setIsPaused(true) : undefined}
      onMouseLeave={pauseOnHover ? () => setIsPaused(false) : undefined}
    >
      <div
        className={`marquee-track flex ${gap} w-max py-2`}
        style={{
          animation: `marquee-scroll-${direction} ${speed}s linear infinite`,
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      >
        {duplicated.map((child, idx) => (
          <div
            key={idx}
            className="marquee-item flex-shrink-0"
            aria-hidden={idx >= items.length ? 'true' : undefined}
          >
            {child}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee-scroll-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-scroll-right {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}
