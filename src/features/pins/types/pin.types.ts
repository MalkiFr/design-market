import type { ImageAsset } from '../../../shared/types/image.types'

export interface Pin {
  readonly id: string
  readonly boardId: string
  readonly image: ImageAsset
  readonly title?: string
  readonly sourceUrl?: string
}
