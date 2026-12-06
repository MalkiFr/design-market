import type { Pin } from '../../types/pin.types'
import { GALLERY_COPY } from '../../../../shared/config/gallery-copy'
import { MasonryLayout } from '../MasonryLayout/MasonryLayout'
import styles from './PinGallery.module.css'

interface PinGalleryProps {
  readonly pins: readonly Pin[]
  readonly selectedPinId?: string | undefined
  readonly onSelect: (pin: Pin) => void
}

export function PinGallery({ pins, selectedPinId, onSelect }: PinGalleryProps) {
  if (pins.length === 0) {
    return (
      <div className={styles.empty} role="status">
        {GALLERY_COPY.pinEmpty}
      </div>
    )
  }

  return (
    <MasonryLayout
      pins={pins}
      selectedPinId={selectedPinId}
      onSelect={onSelect}
    />
  )
}
