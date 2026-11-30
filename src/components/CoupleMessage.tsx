import type { WeddingContent } from '../types/wedding'


interface CoupleMessageProps {
  content: WeddingContent
}

export function CoupleMessage({ content }: CoupleMessageProps) {
  return (
    <section className="note-section" id="note" aria-labelledby="note-title">
      <img className="closing-photo" src="/media/pre-wedding/4677-900.jpg" width="600" height="900" loading="lazy" alt="Noro smiling as Solomon leans close."/>
      <div><p className="eyebrow"><span /> A note from us <span /></p>
      <h2 id="note-title">With <em>love.</em></h2>
      {content.personalMessage
        ? content.personalMessage.split('\n\n').map(paragraph => <p className="note-message" key={paragraph}>{paragraph}</p>)
        : <p className="note-placeholder">Thank you for celebrating with us in Jos.</p>}
      <span className="note-monogram">N<span>&amp;</span>S</span>
      {content.publicContact && <a className="couple-contact" href={`mailto:${content.publicContact}`}>{content.publicContact}</a>}
      <p className="note-signature"><strong>{content.couple.shortNames}</strong></p>
      </div>
    </section>
  )
}


