import { useEffect, useState } from 'react'

export function useTheme() {
  const [override, setOverride] = useState<string | null>(() => {
    try { return localStorage.getItem('ns-theme') } catch { return null }
  })
  const [systemDark, setSystemDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  const dark = override === 'dark' || (override !== 'light' && systemDark)

  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: dark)')
    const update = () => setSystemDark(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  function toggle() {
    const next = dark ? 'light' : 'dark'
    setOverride(next)
    try { localStorage.setItem('ns-theme', next) } catch { /* Storage is optional. */ }
  }
  return { dark, toggle }
}
