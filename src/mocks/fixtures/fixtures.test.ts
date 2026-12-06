import { describe, expect, it } from 'vitest'
import {
  isValidDesignResultCollage,
  isValidDesignResultData,
  isValidPaletteHexValue,
} from '../../features/design-result'
import { isValidImageAsset } from '../../shared/lib/image-validation'
import { BOARD_FIXTURES } from './boards'
import { PIN_FIXTURES } from './pins'
import { PRODUCT_CATALOG } from './products'
import { RESULT_FIXTURES } from './results'

describe('mock fixtures', () => {
  it('contains four required boards with stable identifiers', () => {
    expect(BOARD_FIXTURES.map(({ id }) => id)).toEqual([
      'living-room',
      'bedroom',
      'kids-room',
      'teen-room',
    ])
  })

  it('provides three real cover images for every board', () => {
    expect(
      BOARD_FIXTURES.every((board) => board.coverImages.length === 3),
    ).toBe(true)
  })

  it('contains eight pins for every board', () => {
    for (const board of BOARD_FIXTURES) {
      expect(
        PIN_FIXTURES.filter((pin) => pin.boardId === board.id),
      ).toHaveLength(8)
    }
  })

  it('provides a deterministic result for every pin', () => {
    expect(RESULT_FIXTURES).toHaveLength(PIN_FIXTURES.length)

    for (const pin of PIN_FIXTURES) {
      const result = RESULT_FIXTURES.find(
        (candidate) => candidate.pinId === pin.id,
      )

      expect(result).toBeDefined()
      expect(result?.inspirationImage).toEqual(pin.image)
      expect(result?.products).toHaveLength(5)
    }
  })

  it('uses reusable catalog products and consistent result identifiers', () => {
    const catalogIds = new Set(PRODUCT_CATALOG.map((product) => product.id))

    for (const result of RESULT_FIXTURES) {
      expect(result.products.every(({ id }) => catalogIds.has(id))).toBe(true)
      expect(new Set(result.products.map(({ id }) => id)).size).toBe(5)
      expect(isValidDesignResultData(result)).toBe(true)
      expect(isValidDesignResultCollage(result)).toBe(true)
    }
  })

  it('uses valid image dimensions and valid palette HEX values', () => {
    for (const board of BOARD_FIXTURES) {
      expect(board.coverImages.every(isValidImageAsset)).toBe(true)
    }

    for (const pin of PIN_FIXTURES) {
      expect(isValidImageAsset(pin.image)).toBe(true)
    }

    for (const result of RESULT_FIXTURES) {
      expect(isValidImageAsset(result.inspirationImage)).toBe(true)
      expect(
        result.products.every(({ image }) => isValidImageAsset(image)),
      ).toBe(true)
      expect(
        result.palette.every(({ hex }) => isValidPaletteHexValue(hex)),
      ).toBe(true)
    }
  })

  it('returns pin-specific room templates and pin-specific product rotations', () => {
    const templates = new Set(
      RESULT_FIXTURES.map(({ templateId }) => templateId),
    )
    const livingResults = RESULT_FIXTURES.filter(({ pinId }) =>
      pinId.startsWith('living-room'),
    )

    expect(templates.size).toBeGreaterThan(4)
    expect(new Set(livingResults.map(({ id }) => id)).size).toBe(8)
  })
})
