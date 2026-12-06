import type { CollageItem, DesignResult } from '../types/design-result.types'

const isNormalizedCoordinate = (value: number): boolean =>
  Number.isFinite(value) && value >= 0

export const isValidCollageItem = (item: CollageItem): boolean =>
  isNormalizedCoordinate(item.x) &&
  isNormalizedCoordinate(item.y) &&
  isNormalizedCoordinate(item.width) &&
  isNormalizedCoordinate(item.height) &&
  item.width > 0 &&
  item.height > 0 &&
  item.x + item.width <= 1 &&
  item.y + item.height <= 1 &&
  Number.isInteger(item.layer) &&
  item.layer >= 0

export const isValidDesignResultCollage = (result: DesignResult): boolean => {
  const productIds = new Set(result.products.map((product) => product.id))
  const hasUniqueProducts = productIds.size === result.products.length
  const collageProductIds = result.collageItems.map((item) => item.productId)
  const hasUniqueCollageReferences =
    new Set(collageProductIds).size === collageProductIds.length

  return (
    hasUniqueProducts &&
    hasUniqueCollageReferences &&
    result.collageItems.every(
      (item) => isValidCollageItem(item) && productIds.has(item.productId),
    )
  )
}
