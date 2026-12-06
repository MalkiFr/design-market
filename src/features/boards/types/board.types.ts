import type { ImageAsset } from '../../../shared/types/image.types'

export interface Board {
  readonly id: string
  readonly name: string
  readonly coverImages: readonly ImageAsset[]
  readonly sourceUrl?: string
}
