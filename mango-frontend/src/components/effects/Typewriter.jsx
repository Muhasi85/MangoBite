import { useEffect, useRef, useState } from 'react'

/**
 * Typewriter — types out words one char at a time, pauses, backspaces, types next.
 *
 * Props:
 *   words           array of strings to cycle through
 *   typeSpeed       ms per character when typing in (default 80)
 *   deleteSpeed     ms per character when deleting (default 45)
 *   pauseAfterType  ms to hold full word before deleting (default 1800)
 *   pauseAfterDelete ms to pause before next word (default 350)
 *   gradient        if true, apply the mango gradient text style
 *   cursorColor     cursor accent color (default mango)
 *   className       extra classes
 */
export default function Typewriter({
  words = [],
  typeSpeed = 80,
  deleteSpeed = 45,
  pauseAfterType = 1800,
  pauseAfterDelete = 350,
  gradient = true,
  cursorColor = '#FFD60A',
  className = '',
}) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (!words.length) return
    const currentWord = words[wordIndex]

    // Finished typing → pause, then start deleting
    if (!isDeleting && text === currentWord) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), pauseAfterType)
      return () => clearTimeout(timeoutRef.current)
    }

    // Finished deleting → move to next word, pause, type again
    if (isDeleting && text === '') {
      timeoutRef.current = setTimeout(() => {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
      }, pauseAfterDelete)
      return () => clearTimeout(timeoutRef.current)
    }

    // Type or delete one character at a time
    timeoutRef.current = setTimeout(() => {
      setText((prev) =>
        isDeleting ? prev.slice(0, -1) : currentWord.slice(0, prev.length + 1)
      )
    }, isDeleting ? deleteSpeed : typeSpeed)

    return () => clearTimeout(timeoutRef.current)
  }, [text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseAfterType, pauseAfterDelete])

  return (
    <>
      <span
        className={`${gradient ? 'text-gradient-mango' : ''} ${className}`}
        style={{
          // Critical: gives descenders (g, y, p) room to render
          // Padding-bottom adds room below the baseline without affecting line-height
          paddingBottom: '0.15em',
          display: 'inline-block',
        }}
      >
        {text}
        <span
          aria-hidden="true"
          style={{
            display: 'inline-block',
            width: '0.08em',
            height: '0.8em',
            background: cursorColor,
            marginLeft: '0.08em',
            verticalAlign: 'baseline',
            boxShadow: `0 0 12px ${cursorColor}, 0 0 24px ${cursorColor}80`,
            animation: 'typewriter-blink 1s step-end infinite',
            // Use translateY to nudge cursor to sit on baseline correctly
            transform: 'translateY(-0.05em)',
          }}
        />
      </span>
      <style>{`
        @keyframes typewriter-blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </>
  )
}
