import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const ThemeContext = createContext(null)
// Using sessionStorage (not localStorage) so theme resets to dark on every
// fresh visit / new tab / new browser session. Within a single tab session,
// if the user toggles to light, that preference persists until tab close.
const STORAGE_KEY = 'mangobite_theme_session_v1'

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    try {
      // Check session storage only (not localStorage)
      // This means each fresh visit starts in dark, but mid-session toggle persists
      const saved = sessionStorage.getItem(STORAGE_KEY)
      if (saved === 'dark' || saved === 'light') return saved
      // Default: ALWAYS dark on fresh load — ignore system preference
      return 'dark'
    } catch {
      return 'dark'
    }
  })

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') {
      root.classList.add('light')
      root.classList.remove('dark')
    } else {
      root.classList.add('dark')
      root.classList.remove('light')
    }
    root.dataset.theme = theme
    try {
      sessionStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // ignore
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, isDark: theme === 'dark', isLight: theme === 'light' }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
