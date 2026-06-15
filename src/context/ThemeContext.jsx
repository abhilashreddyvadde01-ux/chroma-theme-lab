import { createContext, useCallback, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'chroma-theme'

function getSystemTheme() {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function getInitialMode() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {}
  return 'system'
}

export const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(getInitialMode)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)

  useEffect(() => {
    try {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      const handler = (e) => setSystemTheme(e.matches ? 'dark' : 'light')
      mq.addEventListener('change', handler)
      return () => mq.removeEventListener('change', handler)
    } catch {}
  }, [])

  const resolvedTheme = mode === 'system' ? systemTheme : mode

  useEffect(() => {
    const root = document.documentElement
    resolvedTheme === 'dark'
      ? root.classList.add('dark')
      : root.classList.remove('dark')
  }, [resolvedTheme])

  const setTheme = useCallback((newMode) => {
    setMode(newMode)
    try {
      newMode === 'system'
        ? localStorage.removeItem(STORAGE_KEY)
        : localStorage.setItem(STORAGE_KEY, newMode)
    } catch {}
  }, [])

  const value = useMemo(
    () => ({ mode, resolvedTheme, systemTheme, setTheme }),
    [mode, resolvedTheme, systemTheme, setTheme]
  )

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}
