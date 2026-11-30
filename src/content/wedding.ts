import type { WeddingContent } from '../types/wedding'

export const weddingContent: WeddingContent = {
  couple: {
    bride: 'Noro Pam Chollom',
    groom: 'Solomon Solomon Ekpene',
    shortNames: 'Noro & Solomon',
    monogram: 'N&S',
  },
  families: [
    'Rev. & Mrs. Pam Chollom Gwong',
    'Late Col. & Mrs. Solomon Inyang Ekpene (RTD)',
  ],
  invitationMessage: 'The families cordially request the pleasure of your company',
  invitationDetail: 'To the wedding Solemnization of Holy Matrimony of their children.',
  dateLabel: 'Monday, 28 December 2026',
  shortDateLabel: '28 - 12 - 2026',
  colourNames: ['Cream', 'Tan', 'Sage Green', 'Burnt Orange'],
  events: {
    ceremony: {
      id: 'ceremony',
      title: 'Wedding ceremony',
      venue: "Living Faith Church (Winners' Chapel)",
      address: 'British America, Jos',
      timeZone: 'Africa/Lagos',
      displayTime: '11:00 AM prompt (WAT, UTC+1)',
      startAt: '2026-12-28T11:00:00+01:00',
    },
    reception: {
      id: 'reception',
      title: 'Wedding reception',
      venue: 'Jon Grand Hotel',
      address: 'Bukuru Expressway, Before Angul D Roundabout, Jos',
      timeZone: 'Africa/Lagos',
      displayTime: 'Immediately after the ceremony',
    },
  },
  entryNote: 'Entry is strictly by invitation card.',
  entryNoteDetail: 'Please bring the invitation card you received in person.',
  personalMessage: `The closer we get to 28 December, the more we look forward to seeing you. We know December is a busy time, and we’re grateful you’re making room in your plans to celebrate with us. Knowing you’re counting down with us makes the wait a little sweeter.

We can’t wait to see your faces, laugh together, and celebrate with you. We thank God for bringing us this far and for giving us people like you to share this day with. See you in Jos!`,
}
