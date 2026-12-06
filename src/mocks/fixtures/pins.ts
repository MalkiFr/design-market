import type { Pin } from '../../features/pins'

const roomIds = ['living-room', 'bedroom', 'kids-room', 'teen-room'] as const

const roomAssets = {
  'living-room': {
    directory: 'living-rooms',
    prefix: 'living',
    alt: 'השראת עיצוב לסלון',
    dimensions: [
      [736, 919],
      [736, 1349],
      [736, 1104],
      [736, 1104],
      [736, 1104],
      [736, 1104],
      [736, 1097],
      [736, 916],
    ],
  },
  bedroom: {
    directory: 'bedrooms',
    prefix: 'bedroom',
    alt: 'השראת עיצוב לחדר שינה',
    dimensions: [
      [736, 981],
      [736, 736],
      [736, 901],
      [736, 1075],
      [736, 1104],
      [736, 1104],
      [736, 1104],
      [736, 1055],
    ],
  },
  'kids-room': {
    directory: 'kids-rooms',
    prefix: 'kids-room',
    alt: 'השראת עיצוב לחדר ילדים',
    dimensions: [
      [736, 1308],
      [736, 920],
      [564, 705],
      [736, 1104],
      [736, 1104],
      [736, 1349],
      [735, 804],
      [735, 919],
    ],
  },
  'teen-room': {
    directory: 'teen-rooms',
    prefix: 'teen-room',
    alt: 'השראת עיצוב לחדר נוער',
    dimensions: [
      [735, 919],
      [735, 919],
      [736, 1312],
      [235, 353],
      [736, 1308],
      [736, 1104],
      [736, 1307],
      [719, 1277],
    ],
  },
} as const

export const PIN_FIXTURES: readonly Pin[] = roomIds.flatMap((roomId) => {
  const asset = roomAssets[roomId]

  return asset.dimensions.map(([width, height], index) => {
    const number = String(index + 1).padStart(2, '0')
    const filename =
      asset.prefix === 'living'
        ? `living${number}.jpeg`
        : `${asset.prefix}${number}.jpeg`

    return {
      id: `${roomId}-pin-${index + 1}`,
      boardId: roomId,
      image: {
        src: `${import.meta.env.BASE_URL}images/pins/${asset.directory}/${filename}`,
        alt: `${asset.alt} ${index + 1}`,
        width,
        height,
      },
    }
  })
})
