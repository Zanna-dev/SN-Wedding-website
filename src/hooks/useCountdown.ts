import { useEffect, useState } from 'react'
import type { CountdownStatus, WeddingEvent } from '../types/wedding'
import { getCountdownParts, getCountdownStatus } from '../utils/date'

export function useCountdown(event: WeddingEvent) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const updateTime = () => setNow(new Date())
    const timer = window.setInterval(updateTime, 1000)
    document.addEventListener('visibilitychange', updateTime)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', updateTime)
    }
  }, [])

  const status: CountdownStatus = getCountdownStatus(event, now)
  return {
    status,
    parts: status === 'upcoming' || status === 'wedding-day'
      ? getCountdownParts(event.startAt, now)
      : null,
  }
}
