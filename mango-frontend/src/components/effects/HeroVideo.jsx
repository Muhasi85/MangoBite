import { useState, useEffect, useRef } from 'react'

/**
 * HeroVideo — full-bleed background video for the hero section.
 *
 * Features:
 *   - Autoplay, muted, loop, playsInline (mobile-safe)
 *   - Lazy fade-in when video can play
 *   - Strong dark gradient overlay so text overlay stays readable
 *   - Auto-disabled on mobile (< 768px) for performance
 *   - Respects prefers-reduced-motion accessibility setting
 *   - Falls back to static gradient if video fails to load
 *
 * Props:
 *   src         Path to MP4 (default '/hero-video.mp4' in public folder)
 *   poster      Path to fallback poster image (optional)
 *   overlay     'dark' | 'gradient' | 'theme' (default 'theme')
 *                  - 'dark': flat dark overlay
 *                  - 'gradient': vertical gradient (dark → transparent → dark)
 *                  - 'theme': mango/cyan/purple-tinted dark (matches brand)
 */
export default function HeroVideo({
  src = '/hero-video.mp4',
  poster,
  overlay = 'theme',
}) {
  const videoRef = useRef(null)
  const [canPlay, setCanPlay] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [shouldShow, setShouldShow] = useState(true)

  useEffect(() => {
    // Check user preferences for reduced motion
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Check viewport — disable on mobile for perf
    const isMobile = window.matchMedia('(max-width: 767px)').matches

    if (reducedMotion || isMobile) {
      setShouldShow(false)
      return
    }

    // Hook into video events
    const video = videoRef.current
    if (!video) return

    const onCanPlay = () => setCanPlay(true)
    const onError = () => setHasError(true)

    video.addEventListener('canplay', onCanPlay)
    video.addEventListener('error', onError)

    // Trigger load
    video.load()

    return () => {
      video.removeEventListener('canplay', onCanPlay)
      video.removeEventListener('error', onError)
    }
  }, [])

  // Overlay style based on choice
  const overlayBg = {
    dark: 'rgba(7, 7, 12, 0.75)',
    gradient:
      'linear-gradient(180deg, rgba(7,7,12,0.85) 0%, rgba(7,7,12,0.55) 50%, rgba(7,7,12,0.95) 100%)',
    theme:
      'linear-gradient(180deg, rgba(7,7,12,0.92) 0%, rgba(7,7,12,0.6) 35%, rgba(7,7,12,0.7) 65%, rgba(7,7,12,1) 100%)',
  }[overlay]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Video element - fades in when ready */}
      {shouldShow && !hasError && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
          style={{
            opacity: canPlay ? 1 : 0,
            // Slightly desaturate so it doesn't overpower the brand colors
            filter: 'saturate(0.85) brightness(0.7)',
          }}
        >
          Your browser does not support the video tag.
        </video>
      )}

      {/* Fallback: cyberpunk gradient if no video (mobile / reduced motion / error) */}
      {!shouldShow || hasError ? (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at top, rgba(0, 240, 255, 0.15) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(255, 214, 10, 0.1) 0%, transparent 50%), radial-gradient(ellipse at bottom left, rgba(176, 38, 255, 0.12) 0%, transparent 50%), #07070C',
          }}
        />
      ) : null}

      {/* Dark overlay for text readability */}
      <div
        className="absolute inset-0 hero-video-overlay-dark"
        style={{
          background: overlayBg,
        }}
      />

      {/* Subtle brand-tinted color overlay (gives the video that cyberpunk feel) */}
      <div
        className="absolute inset-0 mix-blend-overlay opacity-40 hero-video-tint"
        style={{
          background:
            'linear-gradient(135deg, rgba(0, 240, 255, 0.15), transparent 40%, rgba(176, 38, 255, 0.15))',
        }}
      />

      {/* Grid texture overlay for cyberpunk feel */}
      <div
        className="absolute inset-0 opacity-10 hero-video-grid"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Fade-to-base-bg at the bottom — smooth transition into the rest of the page */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, var(--bg-base) 90%)',
        }}
      />
    </div>
  )
}
