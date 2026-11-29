import type { WeddingContent, WeddingEvent } from '../types/wedding'
import type { useCountdown } from '../hooks/useCountdown'
import { formatWeddingDate } from '../utils/date'

interface CountdownProps {
  countdown: ReturnType<typeof useCountdown>
  event: WeddingEvent
  coupleNames: WeddingContent['couple']['shortNames']
  fallbackDateLabel: WeddingContent['dateLabel']
}

export function Countdown({ event, coupleNames, fallbackDateLabel, countdown }: CountdownProps) {
  const { status, parts } = countdown

  return (
    <div className="countdown-panel">
      {status === 'past' ? (
        <p className="countdown-message">Thank you for being part of our story.</p>
      ) : status === 'started' ? (
        <p className="countdown-message">Today is the day. Let the celebration begin.</p>
      ) : status === 'invalid' || !parts ? (
        <p className="countdown-message">Ceremony: {fallbackDateLabel} at {event.displayTime}</p>
      ) : (
        <>
          <span className="countdown-label">
            {status === 'wedding-day' ? 'The celebration begins in' : `Counting down to ${coupleNames}`}
          </span>
          <div className="countdown-units" aria-live="off">
            {([
              ['Days', parts.days],
              ['Hours', parts.hours],
              ['Minutes', parts.minutes],
              ['Seconds', parts.seconds],
            ] as const).map(([label, value]) => (
              <div className="countdown-unit" key={label}>
                <span className="countdown-value">{String(value).padStart(2, '0')}</span>
                <span className="countdown-unit-label">{label}</span>
              </div>
            ))}
          </div>
        </>
      )}
      {(status === 'upcoming' || status === 'wedding-day') && (
        <span className="countdown-date">{formatWeddingDate(event)} <i /> {event.displayTime}</span>
      )}
    </div>
  )
}
