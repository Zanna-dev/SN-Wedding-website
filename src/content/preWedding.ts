import type { Memory } from '../types/wedding'

const portraits: [file: number, alt: string, width?: number][] = [
  [4744, 'Noro seated on a bench in turquoise with Solomon standing behind her in cream.'],
  [4755, 'Solomon rests his hand on Noro’s shoulder as she holds her fan.'],
  [4761, 'Noro stands beside Solomon, seated with his cane.'],
  [4767, 'A close portrait of Noro with her arm around Solomon’s shoulders.'],
  [4812, 'Noro holds her fan as she and Solomon face the camera.'],
  [4816, 'Noro and Solomon stand together looking to the side.', 617],
  [4824, 'Solomon leans against Noro’s shoulder as she raises her fan.'],
  [4847, 'Noro holds her Nwan Udoh fan behind Solomon as they embrace.'],
  [4900, 'Noro in a turquoise gele, looking to the side.'],
  [4722, 'Solomon in sunglasses and an embroidered cap.'],
  [4899, 'Noro faces the camera with one hand resting on her shoulder.'],
  [4733, 'Solomon seated with both hands resting on his cane.'],
  [4677, 'Noro smiles as Solomon leans close behind her.'],
  [4532, 'Noro rests her head on Solomon’s shoulder beside a sunlit window.'],
  [4565, 'Noro looks at the camera over Solomon’s shoulder, holding his arm.'],
  [4388, 'Solomon stands behind Noro in her white pinstriped suit.', 643],
  [4399, 'Solomon turns toward Noro as they stand holding hands.', 643],
  [4404, 'Solomon kisses Noro’s hand as she smiles.', 643],
  [4425, 'Noro and Solomon sit side by side wearing sunglasses.', 643],
  [4504, 'Solomon stands beside Noro as she sits in a wooden armchair.', 643],
]

const photos: Memory[] = portraits.map(([file, alt, width = 600], index) => ({
  id: `pre-wedding-${file}`,
  title: 'Our pre-wedding shoot',
  caption: `Photograph ${index + 1} of ${portraits.length}`,
  displayOrder: index + 1,
  alt,
  image: {
    fallback: `/media/pre-wedding/${file}-900.jpg`,
    webp: `/media/pre-wedding/${file}-900.webp`,
    fullResolution: `/media/pre-wedding/${file}-2048.jpg`,
    width,
    height: 900,
  },
}))

export const preWedding: Memory = {
  ...photos[0],
  id: 'pre-wedding',
  caption: 'Our pre-wedding portraits',
  photos,
  displayOrder: 3,
}
