import type { WeddingEvent } from '../types/wedding'

export function getDirectionsLink(event: WeddingEvent) {
  if (event.mapUrl) return { href: event.mapUrl, label: 'Get directions' }
  const query = encodeURIComponent(`${event.venue}, ${event.address}`)
  return {
    href: `https://www.google.com/maps/dir/?api=1&destination=${query}`,
    label: 'Get directions',
  }
}

