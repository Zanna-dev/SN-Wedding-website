import { useEffect, useRef } from 'react'
import { useReducedMotion } from './useReducedMotion'

export function useInvitationReveals(opened: boolean) {
  const page = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!opened || reduced || !page.current || !('IntersectionObserver' in window)) return
    const animations = new Set<Animation>()
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        const animation = entry.target.animate([
          { opacity: 0.55, transform: 'translateY(16px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ], { duration: 620, easing: 'cubic-bezier(.16,1,.3,1)' })
        animations.add(animation)
        animation.onfinish = () => animations.delete(animation)
      }
    }, { threshold: 0.08 })
    page.current.querySelectorAll('.chapters > header, .chapter-images, .album-composition, .venue-card, .closing-photo')
      .forEach(element => observer.observe(element))
    return () => {
      observer.disconnect()
      animations.forEach(animation => animation.cancel())
    }
  }, [opened, reduced])

  return page
}
