import type { WeddingContent } from '../types/wedding'

import { CalendarButton } from './CalendarButton'
import { EventCard } from './EventCard'

interface WeddingDetailsProps {
  content: WeddingContent
}

export function WeddingDetails({ content }: WeddingDetailsProps) {
  const events = Object.values(content.events)
  const ceremony = content.events.ceremony

  return (
    <section className="details-section wedding-itinerary" id="details" aria-labelledby="details-title">
      <div className="details-heading">
        <p className="eyebrow"><span /> {content.dateLabel} <span /></p>
        <h2 id="details-title">The day <em>at a glance.</em></h2>
      </div>
      <p className="family-line">The families of {content.families.join(" and ")} cordially invite you to celebrate the holy matrimony of their children.</p>
      <div className="venue-pair">
        {events.map((event) => (
          <EventCard event={event} key={event.id} />
        ))}
      </div>
      <div className="colour-note">
        <span>Colours of the day</span>
        <ul className="colour-swatches">
          {content.colourNames.map((colour) => (
            <li className="colour-swatch" key={colour}>
              <img src={`/media/colours/${colour.toLowerCase().replaceAll(' ', '-')}.jpg`}
                alt="" width="96" height="96" loading="lazy" />
              {colour}
            </li>
          ))}
        </ul>
      </div>
      <div className="guest-note">
        <span className="guest-note-mark" aria-hidden="true">*</span>
        <p>{content.entryNote}<br /><span>{content.entryNoteDetail}</span></p>
      </div>
      <CalendarButton event={ceremony} coupleNames={content.couple.shortNames} />
    </section>
  )
}

