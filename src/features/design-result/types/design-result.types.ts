import type { ImageAsset } from '../../../shared/types/image.types'

export interface Product {
  readonly id: string
  readonly name: string
  readonly image: ImageAsset
  readonly merchantName?: string
  readonly purchaseUrl?: string
  readonly price?: number
  readonly currency?: string
  readonly availability?: boolean
}

export interface PaletteColor {
  readonly hex: string
  readonly name?: string
}

export interface CollageItem {
  readonly productId: string
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
  readonly layer: number
}

export interface DesignResult {
  readonly id: string
  readonly pinId: string
  readonly inspirationImage: ImageAsset
  readonly products: readonly Product[]
  readonly palette: readonly PaletteColor[]
  readonly collageItems: readonly CollageItem[]
  readonly templateId: string
}
