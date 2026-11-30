import { preWedding } from './preWedding'
import { courtWedding } from './courtWedding'
import type { Memory } from '../types/wedding'

const engagementPhotos: Memory[] = [
  'The ring box and red-wrapped bouquet on the bed.',
  'Solomon tying his trainers before the proposal.',
  'Solomon getting ready by the mirror.',
  'Noro holding the bouquet beside Solomon.',
  'Solomon kneeling and placing the ring on Noro’s hand.',
  'Noro smiling behind her hand with the engagement ring.',
  'Noro and Solomon standing beneath the flower arch.',
  'Guests photographing Noro as she holds up her ring.',
  'Noro posing with her bouquet in front of the proposal sign.',
  'Noro and Solomon surrounded by friends at the engagement.',
  'A group portrait with the couple beneath the balloons.',
  'Noro and Solomon posing with guests beneath heart-shaped balloons.',
  'Solomon beside a guest holding a red rose.',
  'Guests sharing a meal around a low table under purple lighting.',
].map((alt, index, photos) => {
  const number = index + 1
  const landscape = number === 11 || number === 12
  return {
    id: `engagement-photo-${number}`, title: 'Our engagement', alt,
    caption: `Photograph ${number} of ${photos.length}`, displayOrder: number,
    image: {
      fallback: `/media/engagement/photo-${String(number).padStart(2, '0')}.jpg`,
      webp: `/media/engagement/photo-${String(number).padStart(2, '0')}.webp`,
      width: landscape ? 1080 : 810, height: landscape ? 810 : 1080,
    },
  }
})

export const memories: Memory[] = [{
  id: 'engagement',
  title: 'Our Engagement',
  caption: 'Engagement day film',
  story: `Getting engaged made marriage feel real for us. After that evening with our family and friends, we began planning the wedding, talking about our hopes for married life, and praying together about the home we wanted to build.

To everyone who was there the night we got engaged, thank you. Some of you helped make the evening happen, and some of you came to celebrate with us. We’re grateful for both.`,
  cover: {
    image: { fallback: '/media/engagement/proposal-cover-preview.jpg', webp: '/media/engagement/proposal-cover-preview.webp', width: 780, height: 1040 },
    alt: 'A glowing “Will you marry me?” sign beneath a red balloon arch, with candles and rose petals.',
  },
  image: engagementPhotos[4].image,
  alt: engagementPhotos[4].alt,
  photos: engagementPhotos,
  videoSrc: '/media/engagement-day.mp4',
  displayOrder: 1,
}, courtWedding, preWedding]

