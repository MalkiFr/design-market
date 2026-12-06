import type { Board } from '../../types/board.types'
import { ImagePlaceholder } from '../../../../shared/ui/ImagePlaceholder'
import styles from './BoardCover.module.css'

interface BoardCoverProps {
  readonly board: Board
}

export function BoardCover({ board }: BoardCoverProps) {
  return (
    <div className={styles.cover} aria-hidden="true" dir="ltr">
      <div className={styles.largeSlot} data-slot="main">
        <ImagePlaceholder
          image={board.coverImages[0]}
          loading="eager"
          className={styles.slotImage}
          fill
          coverFallback="main"
        />
      </div>
      <div className={styles.topSlot} data-slot="top">
        <ImagePlaceholder
          image={board.coverImages[1]}
          loading="lazy"
          className={styles.slotImage}
          fill
          coverFallback="top"
        />
      </div>
      <div className={styles.bottomSlot} data-slot="bottom">
        <ImagePlaceholder
          image={board.coverImages[2]}
          loading="lazy"
          className={styles.slotImage}
          fill
          coverFallback="bottom"
        />
      </div>
    </div>
  )
}
