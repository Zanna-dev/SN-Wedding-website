import type { WeddingEvent } from '../types/wedding'
import { getDirectionsLink } from '../utils/directions'

interface EventCardProps {
  event: WeddingEvent
}

export function EventCard({ event }: EventCardProps) {
  const directions = getDirectionsLink(event)
  const isReception = event.id === 'reception'

  return (
    <article className={`venue-card venue-card--${event.id}`}>
      <header className="venue-card-header">
        <img className="venue-photo" src={isReception ? '/media/venues/event-centre.jpg' : '/media/venues/church.jpg'}
          alt="" width="180" height="120" loading="lazy" decoding="async" />
        <div>
          <p>{isReception ? 'Reception' : 'Church ceremony'}</p>
          <span>{event.displayTime}</span>
        </div>
      </header>
      <h3>{event.venue}</h3>
      <p className="venue-address">{event.address}</p>
      <a className="venue-directions" href={directions.href} target="_blank" rel="noreferrer"
        aria-label={`${directions.label} for ${event.venue}`}>
        {directions.label} <span aria-hidden="true">&#8599;</span>
      </a>
    </article>
  )
}
