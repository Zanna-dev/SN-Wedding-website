
import { useEffect, useState } from 'react'
import type { WeddingContent } from '../types/wedding'

interface SiteHeaderProps {
  dark: boolean
  onToggle: () => void
  content: WeddingContent
}

export function SiteHeader({ content, dark, onToggle }: SiteHeaderProps) {
  const [active, setActive] = useState('welcome')

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'))
    let frame = 0
    function update() {
      frame = 0
      const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * .35).pop()
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'note' : current?.id ?? 'welcome')
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  return (
    <header className="site-header">
      <a className="wordmark" href="#welcome" aria-label={`${content.couple.shortNames}, home`}>
        <span className="wordmark-monogram">
          {content.couple.monogram.split('&')[0]}<span>&amp;</span>{content.couple.monogram.split('&')[1]}
        </span>
        <span className="wordmark-caption">NS2026</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#story" aria-current={active === 'story' ? 'location' : undefined}>Story</a>
        <a href="#album" aria-current={active === 'album' ? 'location' : undefined}>Albums</a>
        <a href="#details" aria-current={active === 'details' ? 'location' : undefined}>Details</a>
        <a href="#note" aria-current={active === 'note' ? 'location' : undefined}>Our note</a>
        <button className="theme-switch" type="button" role="switch" aria-label="Dark mode"
          aria-checked={dark} title={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={onToggle}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <g className="theme-sun">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </g>
            <path className="theme-moon" d="M20.6 14.1A9 9 0 0 1 9.9 3.4a9 9 0 1 0 10.7 10.7Z" />
          </svg>
        </button>
      </nav>
    </header>
  )
}





