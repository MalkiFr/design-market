export type {
  CollageItem,
  DesignResult,
  PaletteColor,
  Product,
} from './types/design-result.types'
export {
  isValidCollageItem,
  isValidDesignResultCollage,
} from './lib/validate-collage'
export {
  hasValidProductPrice,
  isValidDesignResultData,
  isValidPaletteHexValue,
} from './lib/validate-design-result'
