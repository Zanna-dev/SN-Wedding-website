import type { WeddingEvent } from '../types/wedding'
import { downloadCalendarFile } from '../utils/calendar'

interface CalendarButtonProps {
  event: WeddingEvent
  coupleNames: string
}

export function CalendarButton({ event, coupleNames }: CalendarButtonProps) {
  return (
    <>
      <button className="calendar-button" type="button" onClick={() => downloadCalendarFile(event, coupleNames)}>
        Add ceremony to calendar <span aria-hidden="true">&#8599;</span>
      </button>
      <p className="calendar-hint">Open the downloaded event in your calendar to save it.</p>
    </>
  )
}

