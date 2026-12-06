import type { Product } from '../../features/design-result'

const chairImage = {
  src: import.meta.env.BASE_URL + 'images/placeholders/product-chair.svg',
  alt: 'Chair placeholder',
  width: 400,
  height: 400,
} as const
const sofaImage = {
  src: import.meta.env.BASE_URL + 'images/placeholders/product-sofa.svg',
  alt: 'Sofa placeholder',
  width: 520,
  height: 360,
} as const
const tableImage = {
  src: import.meta.env.BASE_URL + 'images/placeholders/product-table.svg',
  alt: 'Table placeholder',
  width: 480,
  height: 320,
} as const
const lampImage = {
  src: import.meta.env.BASE_URL + 'images/placeholders/product-lamp.svg',
  alt: 'Lamp placeholder',
  width: 280,
  height: 420,
} as const
const rugImage = {
  src: import.meta.env.BASE_URL + 'images/placeholders/product-rug.svg',
  alt: 'Rug placeholder',
  width: 600,
  height: 360,
} as const
const bedImage = {
  src: import.meta.env.BASE_URL + 'images/placeholders/product-bed.svg',
  alt: 'Bed placeholder',
  width: 620,
  height: 360,
} as const

export const PRODUCT_CATALOG: readonly Product[] = [
  { id: 'living-sofa-1', name: 'Living Room Sofa', image: sofaImage },
  { id: 'living-chair-1', name: 'Living Room Chair', image: chairImage },
  { id: 'living-table-1', name: 'Living Room Table', image: tableImage },
  { id: 'living-lamp-1', name: 'Living Room Lamp', image: lampImage },
  { id: 'living-rug-1', name: 'Living Room Rug', image: rugImage },

  { id: 'bedroom-bed-1', name: 'Bedroom Bed', image: bedImage },
  { id: 'bedroom-chair-1', name: 'Bedroom Chair', image: chairImage },
  { id: 'bedroom-table-1', name: 'Bedside Table', image: tableImage },
  { id: 'bedroom-lamp-1', name: 'Bedside Lamp', image: lampImage },
  { id: 'bedroom-rug-1', name: 'Bedroom Rug', image: rugImage },

  { id: 'kids-chair-1', name: 'Kids Chair', image: chairImage },
  { id: 'kids-table-1', name: 'Kids Table', image: tableImage },
  { id: 'kids-lamp-1', name: 'Kids Lamp', image: lampImage },
  { id: 'kids-rug-1', name: 'Kids Rug', image: rugImage },
  { id: 'kids-sofa-1', name: 'Kids Reading Sofa', image: sofaImage },

  { id: 'teen-chair-1', name: 'Teen Chair', image: chairImage },
  { id: 'teen-table-1', name: 'Teen Desk', image: tableImage },
  { id: 'teen-lamp-1', name: 'Teen Lamp', image: lampImage },
  { id: 'teen-rug-1', name: 'Teen Rug', image: rugImage },
  { id: 'teen-sofa-1', name: 'Teen Lounge Sofa', image: sofaImage },
]

export const getRoomProducts = (roomId: string): readonly Product[] => {
  const prefixes: Record<string, string> = {
    'living-room': 'living',
    bedroom: 'bedroom',
    'kids-room': 'kids',
    'teen-room': 'teen',
  }
  const prefix = prefixes[roomId]

  return prefix
    ? PRODUCT_CATALOG.filter((product) => product.id.startsWith(prefix))
    : []
}
