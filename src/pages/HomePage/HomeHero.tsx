import { HOME_COPY } from '../../shared/config/home-copy'
import styles from './HomePage.module.css'

export function HomeHero() {
  return (
    <header className={styles.hero}>
      <h1 className={styles.heroHeading}>{HOME_COPY.heroHeading}</h1>
      <p className={styles.heroSubtitle}>{HOME_COPY.heroSubtitle}</p>
      <p className={styles.heroSupport}>{HOME_COPY.heroSupport}</p>
    </header>
  )
}
