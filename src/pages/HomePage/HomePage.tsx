import type { BoardService } from '../../features/boards'
import { BoardDiscovery } from './BoardDiscovery'
import { HomeHero } from './HomeHero'
import styles from './HomePage.module.css'

interface HomePageProps {
  readonly boardService: BoardService
}

export function HomePage({ boardService }: HomePageProps) {
  return (
    <div className={styles.page}>
      <HomeHero />
      <BoardDiscovery boardService={boardService} />
    </div>
  )
}
