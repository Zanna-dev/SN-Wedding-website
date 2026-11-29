import type { WeddingContent } from '../types/wedding'

interface Props {
  content: WeddingContent
  opening: boolean
  onOpen: () => void
  onSkip: () => void
}

export function InvitationCover({ content, opening, onOpen, onSkip }: Props) {
  return <main className="portrait-cover" data-opening={opening}>
    <picture>
      <source media="(max-width: 768px)" type="image/webp" srcSet="/media/pre-wedding/4761-hero.webp" />
      <img className="cover-portrait" src="/media/pre-wedding/4761-2048.jpg"
      srcSet="/media/pre-wedding/4761-900.jpg 600w, /media/pre-wedding/4761-2048.jpg 1365w"
      sizes="min(100vw, 67vh)" fetchPriority="high"
      alt="Noro in turquoise standing beside Solomon, seated with his cane."/>
    </picture>
    <button className="skip-cover" onClick={onSkip}>Skip intro</button>
    <div className="cover-inscription">
      <p className="kicker">The wedding invitation</p>
      <h1>{content.couple.shortNames}</h1>
      <p>{content.dateLabel} · Jos, Nigeria</p>
      <button className="cover-open" onClick={onOpen} disabled={opening}>
        {opening ? 'Opening invitation' : 'Open invitation'} <span aria-hidden="true">↗</span>
      </button>
    </div>
  </main>
}
