import { describe, expect, it } from 'vitest'
import { getMasonryLayout } from './MasonryLayout'

describe('getMasonryLayout', () => {
  it('sizes 1000px content to four approximately 238px columns', () => {
    const layout = getMasonryLayout(1000)
    expect(layout.columnCount).toBe(4)
    expect(layout.columnWidth).toBeCloseTo(238)
  })

  it('caps 1200px content at four 260px columns', () => {
    const layout = getMasonryLayout(1200)
    expect(layout.columnCount).toBe(4)
    expect(layout.columnWidth).toBe(260)
  })

  it('uses five columns for 1250px content', () => {
    const layout = getMasonryLayout(1250)
    expect(layout.columnCount).toBe(5)
    expect(layout.columnWidth).toBeCloseTo(237.2)
  })

  it('uses two practical columns on standard mobile widths', () => {
    expect(getMasonryLayout(390).columnCount).toBe(2)
    expect(getMasonryLayout(343).columnCount).toBe(2)
  })

  it('uses one column below 340px', () => {
    expect(getMasonryLayout(288).columnCount).toBe(1)
    expect(getMasonryLayout(320).columnCount).toBe(1)
  })
})
