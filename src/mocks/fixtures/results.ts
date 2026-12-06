import type {
  CollageItem,
  DesignResult,
  PaletteColor,
} from '../../features/design-result'
import type { Pin } from '../../features/pins'
import { PIN_FIXTURES } from './pins'
import { getRoomProducts } from './products'

const palettes: Record<string, readonly PaletteColor[]> = {
  'living-room': [
    { hex: '#657458' },
    { hex: '#A9AE9D' },
    { hex: '#D8D2C4' },
    { hex: '#30352E' },
    { hex: '#F7F6F2' },
  ],
  bedroom: [
    { hex: '#7A8171' },
    { hex: '#C8C1B3' },
    { hex: '#EEEAE1' },
    { hex: '#3D4238' },
    { hex: '#FFFFFF' },
  ],
  'kids-room': [
    { hex: '#8A9A78' },
    { hex: '#B8C4A8' },
    { hex: '#D9CDB3' },
    { hex: '#657458' },
    { hex: '#F7F6F2' },
  ],
  'teen-room': [
    { hex: '#69765E' },
    { hex: '#A1A895' },
    { hex: '#C6C0B2' },
    { hex: '#42483C' },
    { hex: '#ECEAE4' },
  ],
}

const collageCoordinates = [
  [
    [0.06, 0.12, 0.18, 0.24],
    [0.72, 0.08, 0.18, 0.22],
    [0.58, 0.58, 0.28, 0.18],
    [0.08, 0.67, 0.12, 0.22],
    [0.34, 0.72, 0.32, 0.14],
  ],
  [
    [0.1, 0.08, 0.2, 0.26],
    [0.68, 0.18, 0.16, 0.2],
    [0.54, 0.64, 0.3, 0.16],
    [0.82, 0.62, 0.1, 0.24],
    [0.3, 0.76, 0.3, 0.12],
  ],
  [
    [0.04, 0.2, 0.22, 0.2],
    [0.74, 0.1, 0.2, 0.24],
    [0.62, 0.68, 0.26, 0.14],
    [0.14, 0.62, 0.14, 0.24],
    [0.36, 0.78, 0.28, 0.12],
  ],
] as const

const createCollageItems = (
  pinIndex: number,
  productIds: readonly string[],
): readonly CollageItem[] => {
  const coordinateSet =
    collageCoordinates[pinIndex % collageCoordinates.length] ??
    collageCoordinates[0]

  return productIds.map((productId, index) => {
    const coordinates = coordinateSet[index] ?? coordinateSet[0]
    const [x, y, width, height] = coordinates

    return {
      productId,
      x,
      y,
      width,
      height,
      layer: index + 1,
    }
  })
}

const pinNumber = (pin: Pin): number =>
  Number(pin.id.split('-pin-')[1] ?? '1') - 1

export const RESULT_FIXTURES: readonly DesignResult[] = PIN_FIXTURES.map(
  (pin) => {
    const index = pinNumber(pin)
    const roomId = pin.boardId
    const products = getRoomProducts(roomId)
    const rotatedProducts = products.map((_, productIndex) => {
      const product =
        products[(productIndex + (index % products.length)) % products.length]

      if (!product) {
        throw new Error(`Missing product fixture for ${roomId}`)
      }

      return product
    })

    return {
      id: `${pin.id}-result`,
      pinId: pin.id,
      inspirationImage: pin.image,
      products: rotatedProducts,
      palette: palettes[roomId] ?? [{ hex: '#657458' }],
      collageItems: createCollageItems(
        index,
        rotatedProducts.map(({ id }) => id),
      ),
      templateId: `${roomId}-template-${(index % 3) + 1}`,
    }
  },
)
