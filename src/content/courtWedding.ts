import type { Memory } from '../types/wedding'

const photographs: [number, number, string][] = [
  [1, 810, 'Noro and Solomon seated at the registry table.'],
  [2, 810, 'The couple standing with their hands raised during the ceremony.'],
  [3, 810, 'Noro holding her white bouquet beneath a tree.'],
  [4, 608, 'Solomon outside the Federal Marriage Registry in Abuja.'],
  [5, 608, 'Solomon with a guest dressed in green and blue.'],
  [6, 608, 'Noro holding the green certificate case outside the registry.'],
  [7, 720, 'Noro standing beside Solomon on the steps.'],
  [8, 720, 'The couple holding hands beneath a white arch.'],
  [10, 810, 'Noro and Solomon embracing beneath the registry sign.'],
  [11, 607, 'The couple with guests in blue and burgundy outside the registry.'],
  [12, 607, 'The marriage certificate being presented at the registry table.'],
  [13, 810, 'The couple displaying their certificate with two guests.'],
  [14, 607, 'Noro with three guests dressed in red and pink.'],
  [15, 810, 'The couple posing with two guests by the registry flowers.'],
  [16, 810, 'A group portrait outside the Abuja registry.'],
]

const photos: Memory[] = photographs.map(([fileNumber, width, alt], index) => {
  const number = index + 1
  return {
    id: `court-photo-${fileNumber}`,
    title: 'Our court wedding',
    caption: `Photograph ${number} of ${photographs.length}`,
    alt,
    displayOrder: number,
    image: {
      fallback: `/media/court-wedding/photo-${String(fileNumber).padStart(2, '0')}.jpg`,
      webp: `/media/court-wedding/photo-${String(fileNumber).padStart(2, '0')}.webp`,
      width, height: 1080,
    },
  }
})

export const courtWedding: Memory = {
  ...photos[8],
  id: 'court-wedding',
  story: "We’d planned for this day, but it was standing together at the registry that made it sink in. We looked around and saw our families, friends, and colleagues who’d come to support us, and all we could think was, ‘We’re actually doing this.’ We said ‘I do’ with our people there to hear it, just as we’d imagined.",
  caption: 'Our ceremony at the Federal Marriage Registry in Abuja.',
  photos,
  displayOrder: 2,
}
