import { useLayoutEffect } from 'react'
import { useInvitationReveals } from '../hooks/useInvitationReveals'
import { CoupleMessage } from '../components/CoupleMessage'
import { MemoryLane } from '../components/MemoryLane'
import { SiteHeader } from '../components/SiteHeader'
import { SiteFooter } from '../components/SiteFooter'
import { WeddingHero } from '../components/WeddingHero'
import { WeddingDetails } from '../components/WeddingDetails'
import { memories } from '../content/memories'
import { weddingContent } from '../content/wedding'
export default function Invitation({ dark, toggle, opened }: { opened: boolean; dark: boolean; toggle: () => void }) {

  const page = useInvitationReveals(opened)
  useLayoutEffect(() => {
    if (!opened) return
    if (window.location.hash) {
      const url = new URL(window.location.href)
      url.hash = ''
      window.history.replaceState(window.history.state, '', url)
    }
    document.getElementById('welcome-title')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [opened])

  return (
    <main ref={page}>
      <WeddingHero content={weddingContent} ceremony={weddingContent.events.ceremony} />
      <SiteHeader content={weddingContent} dark={dark} onToggle={toggle} />
      <MemoryLane memories={memories} />
      <WeddingDetails content={weddingContent} />
      <CoupleMessage content={weddingContent} />
      <SiteFooter content={weddingContent} />
    </main>
  )
}

