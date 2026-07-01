import { useEffect, useRef, useState } from 'react'

export default function Counter({ value, suffix = '', duration = 2000 }) {
  const [current, setCurrent] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef(null)

  // Parse target number from value like "10K+", "5000+", "100%", "24/7"
  const parseTarget = (v) => {
    if (typeof v === 'number') return v
    const match = String(v).match(/[\d.]+/)
    return match ? parseFloat(match[0]) : 0
  }

  const target = parseTarget(value)
  const isSpecial = String(value).includes('/') // for 24/7

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [hasAnimated])

  useEffect(() => {
    if (!hasAnimated || isSpecial) return
    let start = 0
    const startTime = performance.now()
    const animate = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(animate)
      else setCurrent(target)
    }
    requestAnimationFrame(animate)
  }, [hasAnimated, target, duration, isSpecial])

  const displayValue = isSpecial
    ? value
    : String(value).replace(/[\d.]+/, current.toLocaleString())

  return <span ref={ref}>{displayValue}</span>
}
