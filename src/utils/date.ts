import type { CountdownParts, CountdownStatus, WeddingEvent } from '../types/wedding'

export function getCountdownParts(targetDate: string | undefined, now = new Date()): CountdownParts | null {
  if (!targetDate) return null
  const target = new Date(targetDate).getTime()
  if (!Number.isFinite(target)) return null

  const totalSeconds = Math.max(0, Math.floor((target - now.getTime()) / 1000))
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  }
}

export function getDateInTimeZone(date: Date, timeZone: string): string | null {
  try {
    const parts = new Intl.DateTimeFormat('en', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(date)
    const values = new Map(parts.map(({ type, value }) => [type, value] as const))
    return `${values.get('year')}-${values.get('month')}-${values.get('day')}`
  } catch {
    return null
  }
}

export function getCountdownStatus(event: WeddingEvent, now = new Date()): CountdownStatus {
  if (!event.startAt || !Number.isFinite(new Date(event.startAt).getTime())) return 'invalid'
  const localDate = getDateInTimeZone(now, event.timeZone)
  const eventDate = getDateInTimeZone(new Date(event.startAt), event.timeZone)
  if (!localDate || !eventDate) return 'invalid'
  if (localDate > eventDate) return 'past'
  if (now.getTime() >= new Date(event.startAt).getTime()) return 'started'
  if (localDate === eventDate) return 'wedding-day'
  return 'upcoming'
}

export function formatWeddingDate(event: WeddingEvent): string {
  if (!event.startAt) return event.displayTime
  const date = new Date(event.startAt)
  if (!Number.isFinite(date.getTime())) return event.displayTime
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: event.timeZone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}
