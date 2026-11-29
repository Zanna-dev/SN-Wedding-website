export interface WeddingEvent {
  id: 'ceremony' | 'reception'
  title: string
  venue: string
  address: string
  timeZone: string
  displayTime: string
  startAt?: string
  endAt?: string
  mapUrl?: string
}

export interface MemoryImage {
  avif?: string
  webp?: string
  fallback: string
  fullResolution?: string
  width: number
  height: number
}

export interface Memory {
  story?: string
  cover?: Pick<Memory, 'image' | 'alt'>
  photos?: Memory[]
  videoSrc?: string
  id: string
  title: string
  date?: string
  caption: string
  image: MemoryImage
  alt: string
  displayOrder: number
}

export interface WeddingContent {
  couple: {
    bride: string
    groom: string
    shortNames: string
    monogram: string
  }
  families: string[]
  invitationMessage: string
  invitationDetail: string
  dateLabel: string
  shortDateLabel: string
  colourNames: string[]
  events: {
    ceremony: WeddingEvent
    reception: WeddingEvent
  }
  entryNote: string
  entryNoteDetail: string
  personalMessage?: string
  publicContact?: string
}

export interface CountdownParts {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export type CountdownStatus = 'upcoming' | 'wedding-day' | 'started' | 'past' | 'invalid'
