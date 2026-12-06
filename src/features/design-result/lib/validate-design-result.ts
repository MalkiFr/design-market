import type { DesignResult, Product } from '../types/design-result.types'

const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/

export const hasValidProductPrice = (product: Product): boolean =>
  (product.price === undefined && product.currency === undefined) ||
  (product.price !== undefined &&
    product.currency !== undefined &&
    product.price >= 0 &&
    product.currency.trim().length > 0)

export const isValidPaletteHexValue = (hex: string): boolean =>
  HEX_PATTERN.test(hex)

export const isValidDesignResultData = (result: DesignResult): boolean => {
  const uniqueProductIds = new Set(result.products.map(({ id }) => id))

  return (
    result.id.length > 0 &&
    result.pinId.length > 0 &&
    result.templateId.length > 0 &&
    uniqueProductIds.size === result.products.length &&
    result.products.every(hasValidProductPrice) &&
    result.palette.every((color) => isValidPaletteHexValue(color.hex))
  )
}
