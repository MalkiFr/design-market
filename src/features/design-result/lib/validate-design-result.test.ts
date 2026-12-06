import { describe, expect, it } from 'vitest'
import type { DesignResult, Product } from '../types/design-result.types'
import {
  hasValidProductPrice,
  isValidDesignResultData,
  isValidPaletteHexValue,
} from './validate-design-result'

const product: Product = {
  id: 'product-1',
  name: 'Sample product',
  image: {
    src: '/images/placeholders/product-chair.svg',
    alt: 'Sample product',
    width: 400,
    height: 400,
  },
}

const result: DesignResult = {
  id: 'result-1',
  pinId: 'pin-1',
  inspirationImage: {
    src: '/images/placeholders/pin-portrait.svg',
    alt: 'Inspiration',
    width: 800,
    height: 1200,
  },
  products: [product],
  palette: [{ hex: '#657458' }],
  collageItems: [],
  templateId: 'living-room-template-1',
}

describe('design result validation', () => {
  it('accepts valid palette HEX values', () => {
    expect(isValidPaletteHexValue('#657458')).toBe(true)
  })

  it('rejects invalid palette HEX values', () => {
    expect(isValidPaletteHexValue('657458')).toBe(false)
  })

  it('allows unavailable prices and currencies', () => {
    expect(hasValidProductPrice(product)).toBe(true)
  })

  it('requires price and currency together', () => {
    expect(
      hasValidProductPrice({
        ...product,
        price: 100,
      }),
    ).toBe(false)
  })

  it('accepts an otherwise valid result', () => {
    expect(isValidDesignResultData(result)).toBe(true)
  })

  it('rejects duplicate product identifiers', () => {
    expect(
      isValidDesignResultData({
        ...result,
        products: [product, product],
      }),
    ).toBe(false)
  })
})
