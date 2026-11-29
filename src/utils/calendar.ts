import type { WeddingEvent } from '../types/wedding'

function escapeCalendarText(value: string) {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
}

function formatUtcTimestamp(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

function foldCalendarLine(line: string) {
  const encoder = new TextEncoder()
  const folded: string[] = []
  let segment = ''
  let byteLength = 0

  for (const character of line) {
    const characterBytes = encoder.encode(character).length
    if (byteLength + characterBytes > 75) {
      folded.push(segment)
      segment = ` ${character}`
      byteLength = 1 + characterBytes
    } else {
      segment += character
      byteLength += characterBytes
    }
  }

  folded.push(segment)
  return folded.join('\r\n')
}

export function downloadCalendarFile(event: WeddingEvent, coupleNames: string) {
  if (!event.startAt || !Number.isFinite(new Date(event.startAt).getTime())) return false

  const stamp = formatUtcTimestamp(new Date().toISOString())
  const start = formatUtcTimestamp(event.startAt)
  const summary = escapeCalendarText(`${coupleNames} - ${event.title}`)
  const location = escapeCalendarText(`${event.venue}, ${event.address}`)
  const description = escapeCalendarText(
    `Wedding ceremony of ${coupleNames}. Please bring your invitation card for entry.`,
  )
  const content = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Noro and Solomon//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:noro-solomon-ceremony-2026@ns2026',
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].map(foldCalendarLine).join('\r\n')

  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'noro-and-solomon-wedding.ics'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}
