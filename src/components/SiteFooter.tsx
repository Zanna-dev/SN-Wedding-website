import type { WeddingContent } from '../types/wedding'

interface SiteFooterProps {
  content: WeddingContent
}

export function SiteFooter({ content }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <span>{content.couple.monogram} - 2026</span>
      <span>© 2026 Noro &amp; Solomon</span>
      <nav aria-label="Footer"><a href="#details">Wedding details</a> · <a href="#album">Gallery</a> · <a href="#welcome">Back to top ↑</a></nav>
    </footer>
  )
}



