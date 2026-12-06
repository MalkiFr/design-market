import { describe, expect, it } from 'vitest'
import type {
  CollageItem,
  DesignResult,
  Product,
} from '../types/design-result.types'
import {
  isValidCollageItem,
  isValidDesignResultCollage,
} from './validate-collage'

const createProduct = (id: string): Product => ({
  id,
  name: 'Sample product',
  image: {
    src: '/images/placeholders/product.png',
    alt: 'Sample product',
    width: 400,
    height: 400,
  },
})

const createItem = (productId: string): CollageItem => ({
  productId,
  x: 0.2,
  y: 0.25,
  width: 0.3,
  height: 0.4,
  layer: 2,
})

const createResult = (
  products: readonly Product[],
  collageItems: readonly CollageItem[],
): DesignResult => ({
  id: 'result-1',
  pinId: 'pin-1',
  inspirationImage: {
    src: '/images/placeholders/pin.png',
    alt: 'Inspiration',
    width: 800,
    height: 1000,
  },
  products,
  palette: [{ hex: '#657458' }],
  collageItems,
  templateId: 'living-room-1',
})

describe('isValidCollageItem', () => {
  it('accepts normalized coordinates within the canvas', () => {
    expect(isValidCollageItem(createItem('product-1'))).toBe(true)
  })

  it('rejects coordinates outside the normalized canvas', () => {
    expect(
      isValidCollageItem({
        ...createItem('product-1'),
        x: 0.8,
        width: 0.3,
      }),
    ).toBe(false)
  })

  it('rejects negative and non-finite coordinates', () => {
    expect(
      isValidCollageItem({
        ...createItem('product-1'),
        y: -0.1,
      }),
    ).toBe(false)
    expect(
      isValidCollageItem({
        ...createItem('product-1'),
        width: Number.POSITIVE_INFINITY,
      }),
    ).toBe(false)
  })

  it('rejects invalid collage layers', () => {
    expect(
      isValidCollageItem({
        ...createItem('product-1'),
        layer: -1,
      }),
    ).toBe(false)
    expect(
      isValidCollageItem({
        ...createItem('product-1'),
        layer: 1.5,
      }),
    ).toBe(false)
  })
})

describe('isValidDesignResultCollage', () => {
  it('accepts items that reference existing products', () => {
    const products = [createProduct('product-1')]

    expect(
      isValidDesignResultCollage(
        createResult(products, [createItem('product-1')]),
      ),
    ).toBe(true)
  })

  it('rejects items that reference unknown products', () => {
    const products = [createProduct('product-1')]

    expect(
      isValidDesignResultCollage(
        createResult(products, [createItem('missing-product')]),
      ),
    ).toBe(false)
  })

  it('rejects duplicate product identifiers', () => {
    const product = createProduct('product-1')

    expect(
      isValidDesignResultCollage(
        createResult([product, product], [createItem('product-1')]),
      ),
    ).toBe(false)
  })

  it('rejects duplicate collage references', () => {
    const product = createProduct('product-1')

    expect(
      isValidDesignResultCollage(
        createResult(
          [product],
          [createItem('product-1'), createItem('product-1')],
        ),
      ),
    ).toBe(false)
  })

  it('allows products that are represented only outside the collage', () => {
    expect(
      isValidDesignResultCollage(
        createResult([createProduct('product-1')], []),
      ),
    ).toBe(true)
  })
})
