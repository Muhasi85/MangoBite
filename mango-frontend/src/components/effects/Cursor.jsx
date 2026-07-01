import { useEffect, useState, useRef } from 'react'

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)
  const ringRef = useRef(null)
  const ringPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    const down = () => setClicking(true)
    const up = () => setClicking(false)

    const overInteractive = (e) => {
      const target = e.target
      const isInteractive =
        target.closest('a, button, [role="button"], input, textarea, select, [data-cursor="hover"]')
      setHovering(!!isInteractive)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousemove', overInteractive)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)

    let raf
    const animate = () => {
      ringPos.current.x += (pos.x - ringPos.current.x) * 0.18
      ringPos.current.y += (pos.y - ringPos.current.y) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x - 18}px, ${ringPos.current.y - 18}px, 0)`
      }
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousemove', overInteractive)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      cancelAnimationFrame(raf)
    }
  }, [pos.x, pos.y])

  return (
    <>
      {/* Inner dot */}
      <div
        className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference"
        style={{
          transform: `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0)`,
        }}
      >
        <div
          className="rounded-full transition-all duration-150"
          style={{
            width: clicking ? '6px' : '8px',
            height: clicking ? '6px' : '8px',
            background: '#FFD60A',
            boxShadow: '0 0 12px #FFD60A, 0 0 24px rgba(255, 214, 10, 0.6)',
          }}
        />
      </div>

      {/* Outer ring with smooth follow */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998]"
      >
        <div
          className="rounded-full border transition-all duration-200 ease-out"
          style={{
            width: hovering ? '52px' : '36px',
            height: hovering ? '52px' : '36px',
            marginLeft: hovering ? '-8px' : '0',
            marginTop: hovering ? '-8px' : '0',
            borderColor: hovering ? '#00F0FF' : 'rgba(0, 240, 255, 0.4)',
            borderWidth: hovering ? '1.5px' : '1px',
            background: hovering ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
            boxShadow: hovering
              ? '0 0 20px rgba(0, 240, 255, 0.5), inset 0 0 20px rgba(0, 240, 255, 0.15)'
              : '0 0 8px rgba(0, 240, 255, 0.2)',
            transform: clicking ? 'scale(0.85)' : 'scale(1)',
          }}
        />
      </div>

      {/* Crosshair lines for designer feel */}
      <div
        className="pointer-events-none fixed top-0 left-0 z-[9997] opacity-30"
        style={{
          transform: `translate3d(${pos.x}px, 0, 0)`,
          width: '1px',
          height: '100vh',
          background: 'linear-gradient(180deg, transparent, rgba(0, 240, 255, 0.15), transparent)',
          display: hovering ? 'block' : 'none',
        }}
      />
      <div
        className="pointer-events-none fixed top-0 left-0 z-[9997] opacity-30"
        style={{
          transform: `translate3d(0, ${pos.y}px, 0)`,
          width: '100vw',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.15), transparent)',
          display: hovering ? 'block' : 'none',
        }}
      />
    </>
  )
}
