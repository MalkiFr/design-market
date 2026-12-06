import type { ImageAsset } from '../types/image.types'

export const isValidImageAsset = (image: ImageAsset): boolean =>
  Number.isFinite(image.width) &&
  image.width > 0 &&
  Number.isFinite(image.height) &&
  image.height > 0 &&
  image.src.length > 0 &&
  image.alt.length > 0
