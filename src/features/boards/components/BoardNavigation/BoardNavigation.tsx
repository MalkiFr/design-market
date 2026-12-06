import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import type { Board } from '../../types/board.types'
import styles from './BoardNavigation.module.css'

interface BoardNavigationProps {
  readonly boards: readonly Board[]
  readonly activeBoardId: string
}

export function BoardNavigation({
  boards,
  activeBoardId,
}: BoardNavigationProps) {
  const activeRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (typeof activeRef.current?.scrollIntoView === 'function') {
      activeRef.current.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: 'auto',
      })
    }
  }, [activeBoardId])

  return (
    <nav className={styles.navigation} aria-label="לוחות השראה">
      <div className={styles.tabs}>
        {boards.map((board) => {
          const active = board.id === activeBoardId

          return (
            <Link
              key={board.id}
              ref={active ? activeRef : undefined}
              className={`${styles.tab} ${active ? styles.active : ''}`}
              to={`/design/${encodeURIComponent(board.id)}`}
              aria-current={active ? 'page' : undefined}
            >
              {board.name}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
