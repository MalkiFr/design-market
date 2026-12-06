import { describe, expect, it } from 'vitest'
import { isValidImageAsset } from './image-validation'

describe('isValidImageAsset', () => {
  it('accepts positive finite dimensions', () => {
    expect(
      isValidImageAsset({
        src: '/images/placeholders/pin-portrait.svg',
        alt: 'Inspiration',
        width: 800,
        height: 1200,
      }),
    ).toBe(true)
  })

  it('rejects invalid dimensions', () => {
    expect(
      isValidImageAsset({
        src: '/images/placeholders/pin-portrait.svg',
        alt: 'Inspiration',
        width: Number.POSITIVE_INFINITY,
        height: 0,
      }),
    ).toBe(false)
  })
})
