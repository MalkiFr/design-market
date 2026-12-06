import { Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Board, BoardService } from '../../features/boards'
import { BoardGrid } from '../../features/boards'
import { HOME_COPY } from '../../shared/config/home-copy'
import styles from './HomePage.module.css'

interface BoardDiscoveryProps {
  readonly boardService: BoardService
}

type BoardState =
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly boards: readonly Board[] }
  | { readonly status: 'empty' }
  | { readonly status: 'error' }

export function BoardDiscovery({ boardService }: BoardDiscoveryProps) {
  const [state, setState] = useState<BoardState>({ status: 'loading' })
  const [retryVersion, setRetryVersion] = useState(0)
  const requestSequence = useRef(0)

  useEffect(() => {
    const controller = new AbortController()
    const requestId = ++requestSequence.current

    boardService
      .getBoards(controller.signal)
      .then((boards) => {
        if (
          requestSequence.current !== requestId ||
          controller.signal.aborted
        ) {
          return
        }

        setState(
          boards.length > 0
            ? { status: 'success', boards }
            : { status: 'empty' },
        )
      })
      .catch((error: unknown) => {
        if (
          requestSequence.current === requestId &&
          !(error instanceof DOMException && error.name === 'AbortError')
        ) {
          setState({ status: 'error' })
        }
      })

    return () => {
      controller.abort()
    }
  }, [boardService, retryVersion])

  return (
    <section
      id="board-discovery"
      className={styles.boardDiscovery}
      aria-labelledby="board-discovery-heading"
      tabIndex={-1}
    >
      <div className={styles.boardHeader}>
        <h2 id="board-discovery-heading" className={styles.sectionHeading}>
          {HOME_COPY.boardHeading}
        </h2>
        <button
          type="button"
          className={styles.createSpaceAction}
          disabled
          title={HOME_COPY.createSpaceUnavailable}
        >
          <Plus size={18} strokeWidth={1.5} aria-hidden="true" />
          <span>{HOME_COPY.createSpaceAction}</span>
        </button>
      </div>

      <div aria-live="polite" aria-busy={state.status === 'loading'}>
        {state.status === 'loading' && (
          <div className={styles.loadingGrid} aria-label={HOME_COPY.loading}>
            {Array.from({ length: 4 }, (_, index) => (
              <div className={styles.loadingCard} key={index}>
                <div className={styles.loadingCover} />
                <div className={styles.loadingName} />
              </div>
            ))}
            <span className={styles.visuallyHidden}>{HOME_COPY.loading}</span>
          </div>
        )}

        {state.status === 'success' && (
          <>
            <BoardGrid boards={state.boards} />
            <p className={styles.pinterestAttribution}>
              {HOME_COPY.pinterestAttribution}
            </p>
            <p className={styles.demoNotice}>{HOME_COPY.demoNotice}</p>
          </>
        )}

        {state.status === 'empty' && (
          <div className={styles.stateMessage}>
            <p>{HOME_COPY.empty}</p>
          </div>
        )}

        {state.status === 'error' && (
          <div className={styles.stateMessage} role="alert">
            <p>{HOME_COPY.error}</p>
            <button
              type="button"
              className={styles.retryAction}
              onClick={() => {
                setState({ status: 'loading' })
                setRetryVersion((version) => version + 1)
              }}
            >
              {HOME_COPY.retry}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
