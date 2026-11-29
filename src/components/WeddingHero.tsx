import type { WeddingContent, WeddingEvent } from '../types/wedding'

import { HeroSlideshow } from './HeroSlideshow'
import { Countdown } from './Countdown'
import { useCountdown } from '../hooks/useCountdown'
import { getDirectionsLink } from '../utils/directions'


interface WeddingHeroProps {
  content: WeddingContent
  ceremony: WeddingEvent

}

export function WeddingHero({ content, ceremony }: WeddingHeroProps) {
  const countdown = useCountdown(ceremony)
  const nextStop = countdown.status === 'wedding-day' ? ceremony
    : countdown.status === 'started' ? content.events.reception : undefined
  const past = countdown.status === 'past'
  return (
    <section className="welcome-section" id="welcome" aria-labelledby="welcome-title">
      
      <HeroSlideshow />
      <div className="hero-type"><p className="kicker">The wedding of</p>
        <h1 tabIndex={-1} id="welcome-title">Noro <i>&amp;</i><br/> Solomon</h1>
        <p className="hero-date">{content.dateLabel} · Jos, Nigeria</p>
      </div>
      <Countdown event={ceremony} coupleNames={content.couple.shortNames} fallbackDateLabel={content.dateLabel} countdown={countdown} />
      <div className="hero-actions">
        {nextStop ? <>
          <div className="itinerary-stop">
            <p>{nextStop.id === 'ceremony' ? 'Today’s ceremony' : 'After the ceremony'}</p>
            <h2>{nextStop.venue}</h2>
            <span>{nextStop.id === 'ceremony' ? 'Scheduled for ' : ''}{nextStop.displayTime}</span>
          </div>
          <a className="details-action" href={getDirectionsLink(nextStop).href} target="_blank" rel="noreferrer">
            Directions to the {nextStop.id === 'ceremony' ? 'church' : 'reception'}
          </a>
          <a className="text-link" href="#details">Full itinerary</a>
        </> : <>
          <a className="details-action" href={past ? '#album' : '#details'}>{past ? 'View our photos' : 'View wedding details'}</a>
          <a className="text-link" href={past ? '#details' : '#album'}>{past ? 'Wedding details' : 'Explore our gallery'}</a>
        </>}
      </div>
      
    </section>
  )
}






