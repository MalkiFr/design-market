import { Link } from 'react-router-dom'
import type { Board } from '../../types/board.types'
import { BoardCover } from '../BoardCover/BoardCover'
import styles from './BoardCard.module.css'

interface BoardCardProps {
  readonly board: Board
}

export function BoardCard({ board }: BoardCardProps) {
  return (
    <Link
      className={styles.card}
      to={`/design/${encodeURIComponent(board.id)}`}
      aria-label={board.name}
    >
      <BoardCover board={board} />
      <span className={styles.name} dir="rtl">
        {board.name}
      </span>
    </Link>
  )
}
