import type { DesignResult } from '../../features/design-result'
import { ImagePlaceholder } from '../../shared/ui/ImagePlaceholder'
import styles from './DesignCollage.module.css'

interface DesignCollageProps {
  readonly result: DesignResult
}

export function DesignCollage({ result }: DesignCollageProps) {
  const products = result.products

  return (
    <figure className={styles.figure} aria-label="לוח עיצוב מותאם להשראה">
      <div className={styles.canvas}>
        <div className={styles.inspiration}>
          <ImagePlaceholder
            key={result.inspirationImage.src}
            image={result.inspirationImage}
            fill
            className={styles.inspirationImage}
          />
        </div>
        <ul className={styles.composition} aria-label="פריטים מותאמים">
          {products.map((product, index) => (
            <li
              key={product.id}
              className={styles.product}
              data-position={index < 5 ? index : 'extra'}
            >
              <ImagePlaceholder
                key={product.image.src}
                image={{ ...product.image, alt: product.name }}
                fill
                className={styles.productImage}
              />
            </li>
          ))}
        </ul>
      </div>
      <figcaption className={styles.caption}>
        לוח עיצוב להמחשה · הפריטים מותאמים לסגנון ואינם בהכרח זהים למקור.
      </figcaption>
    </figure>
  )
}
