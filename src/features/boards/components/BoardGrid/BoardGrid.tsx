import type { Board } from '../../types/board.types'
import { BoardCard } from '../BoardCard/BoardCard'
import styles from './BoardGrid.module.css'

interface BoardGridProps {
  readonly boards: readonly Board[]
}

export function BoardGrid({ boards }: BoardGridProps) {
  return (
    <div className={styles.grid}>
      {boards.map((board) => (
        <BoardCard key={board.id} board={board} />
      ))}
    </div>
  )
}
