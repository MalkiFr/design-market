import { ArrowLeft, CircleCheck } from 'lucide-react'
import type { Pin } from '../../types/pin.types'
import { GALLERY_COPY } from '../../../../shared/config/gallery-copy'
import { ImagePlaceholder } from '../../../../shared/ui/ImagePlaceholder'
import styles from './PinCard.module.css'

interface PinCardProps {
  readonly pin: Pin
  readonly selected: boolean
  readonly onSelect: (pin: Pin) => void
}

export function PinCard({ pin, selected, onSelect }: PinCardProps) {
  return (
    <article className={styles.card}>
      <button
        type="button"
        className={`${styles.selectionTarget} ${
          selected ? styles.selectedTarget : ''
        }`}
        onClick={() => onSelect(pin)}
        aria-label={`${
          selected ? GALLERY_COPY.selectedAction : GALLERY_COPY.pinAction
        }: ${pin.image.alt}`}
      >
        <ImagePlaceholder
          image={pin.image}
          loading="lazy"
          fill
          className={styles.image}
        />
        <span className={`${styles.action} ${selected ? styles.selected : ''}`}>
          {selected ? (
            <>
              <CircleCheck
                className={styles.actionIcon}
                aria-hidden="true"
                strokeWidth={1.5}
              />
              <span>{GALLERY_COPY.selectedAction}</span>
            </>
          ) : (
            <>
              <ArrowLeft
                className={styles.actionIcon}
                aria-hidden="true"
                strokeWidth={1.5}
              />
              <span>{GALLERY_COPY.pinAction}</span>
            </>
          )}
        </span>
      </button>

      {pin.sourceUrl ? (
        <a
          className={styles.sourceLink}
          href={pin.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {GALLERY_COPY.sourceAction}
        </a>
      ) : null}
    </article>
  )
}
