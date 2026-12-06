import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Pin } from '../../types/pin.types'
import { PinCard } from '../PinCard/PinCard'
import styles from './MasonryLayout.module.css'

export const getMasonryLayout = (
  availableWidth: number,
): { columnCount: number; columnWidth: number } => {
  const targetWidth = 236
  const maxWidth = 260
  const gap = 16
  const width = Math.max(0, availableWidth)

  if (width < 340) {
    return { columnCount: 1, columnWidth: width }
  }

  if (width < 520) {
    const columnCount = 2
    const columnWidth = (width - gap) / columnCount
    return { columnCount, columnWidth }
  }

  const columnCount = Math.max(
    1,
    Math.floor((width + gap) / (targetWidth + gap)),
  )
  const columnWidth = Math.min(
    maxWidth,
    (width - (columnCount - 1) * gap) / columnCount,
  )

  return { columnCount, columnWidth }
}

interface MasonryLayoutProps {
  readonly pins: readonly Pin[]
  readonly selectedPinId?: string | undefined
  readonly onSelect: (pin: Pin) => void
}

export function MasonryLayout({
  pins,
  selectedPinId,
  onSelect,
}: MasonryLayoutProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [layout, setLayout] = useState({ columnCount: 1, columnWidth: 236 })

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }

    const measurementContainer = container.parentElement ?? container
    const updateLayout = () => {
      setLayout(getMasonryLayout(measurementContainer.clientWidth))
    }

    updateLayout()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateLayout)
      return () => window.removeEventListener('resize', updateLayout)
    }

    const observer = new ResizeObserver(updateLayout)
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  const columns = Array.from({ length: layout.columnCount }, () => [] as Pin[])
  pins.forEach((pin, index) => {
    columns[index % layout.columnCount]?.push(pin)
  })

  const galleryWidth =
    layout.columnCount * layout.columnWidth + (layout.columnCount - 1) * 16

  return (
    <div
      ref={containerRef}
      className={styles.layout}
      dir="rtl"
      data-masonry-layout=""
      style={
        {
          '--masonry-columns': layout.columnCount,
          '--pin-column-width': `${layout.columnWidth}px`,
          '--masonry-gallery-width': `${galleryWidth}px`,
        } as CSSProperties
      }
    >
      {columns.map((columnPins, columnIndex) => (
        <div className={styles.column} key={columnIndex}>
          {columnPins.map((pin) => (
            <div
              key={pin.id}
              style={
                {
                  '--pin-aspect-ratio': `${pin.image.width} / ${pin.image.height}`,
                } as CSSProperties
              }
            >
              <PinCard
                pin={pin}
                selected={selectedPinId === pin.id}
                onSelect={onSelect}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
