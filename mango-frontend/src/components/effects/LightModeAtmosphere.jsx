import { useTheme } from '../../context/ThemeContext'

/**
 * LightModeAtmosphere
 *
 * Renders a fixed full-viewport layer of glowing blob elements behind
 * the entire app. Active ONLY in light mode (theme === 'light').
 *
 * Why DOM elements instead of CSS body-bg pseudo-elements?
 * - At wide viewports, CSS radial gradients get visually thin.
 * - Real divs with `filter: blur()` produce far more vivid, painterly glows.
 * - Explicit positions give us pixel control across breakpoints.
 *
 * The component renders nothing in dark mode (zero perf cost, no DOM).
 */
export default function LightModeAtmosphere() {
  const { isLight } = useTheme()
  if (!isLight) return null

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {/* Layer 1: Large warm mango glow — top right (most prominent) */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '900px',
          height: '900px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 180, 0, 0.55) 0%, rgba(255, 200, 30, 0.25) 35%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Layer 2: Mango glow — center right */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          right: '-5%',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 192, 30, 0.45) 0%, rgba(255, 192, 30, 0.18) 40%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Layer 3: Mango glow — bottom right */}
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '15%',
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 180, 0, 0.40) 0%, rgba(255, 180, 0, 0.15) 40%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Layer 4: Soft mango glow — center (between sections) */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '30%',
          width: '700px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(255, 200, 30, 0.30) 0%, rgba(255, 200, 30, 0.12) 40%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Layer 5: Cyan accent — left side */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 200, 220, 0.35) 0%, rgba(0, 200, 220, 0.12) 40%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Layer 6: Cyan accent — bottom left */}
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '-5%',
          width: '650px',
          height: '650px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 220, 240, 0.30) 0%, rgba(0, 220, 240, 0.10) 40%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Layer 7: Purple accent — top left */}
      <div
        style={{
          position: 'absolute',
          top: '-5%',
          left: '15%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(176, 38, 255, 0.25) 0%, rgba(176, 38, 255, 0.08) 40%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Layer 8: Purple accent — middle */}
      <div
        style={{
          position: 'absolute',
          top: '55%',
          left: '5%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(176, 38, 255, 0.22) 0%, rgba(176, 38, 255, 0.08) 40%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Layer 9: Top wash — soft mango sunbeam */}
      <div
        style={{
          position: 'absolute',
          top: '-30%',
          left: '20%',
          width: '60%',
          height: '60%',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(255, 192, 30, 0.30) 0%, rgba(255, 192, 30, 0.10) 40%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'mango-sunbeam-pulse 8s ease-in-out infinite',
        }}
      />

      {/* Layer 10: Bottom center mango anchor */}
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          left: '30%',
          width: '700px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(255, 200, 50, 0.35) 0%, rgba(255, 200, 50, 0.12) 40%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <style>{`
        @keyframes mango-sunbeam-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.05); }
        }
      `}</style>
    </div>
  )
}
