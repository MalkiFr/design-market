import { useState, type CSSProperties } from 'react'
import { Image as ImageIcon } from 'lucide-react'
import type { ImageAsset } from '../../types/image.types'
import styles from './ImagePlaceholder.module.css'

interface ImagePlaceholderProps {
  readonly image?: ImageAsset | undefined
  readonly className?: string | undefined
  readonly loading?: 'eager' | 'lazy'
  readonly fill?: boolean
  readonly coverFallback?: 'main' | 'top' | 'bottom'
}

export function ImagePlaceholder({
  image,
  className = '',
  loading = 'lazy',
  fill = false,
  coverFallback,
}: ImagePlaceholderProps) {
  const [hasError, setHasError] = useState(false)
  const width = image?.width
  const height = image?.height
  const aspectRatio = width && height ? `${width} / ${height}` : undefined
  const style: CSSProperties | undefined =
    !fill && aspectRatio ? { aspectRatio } : undefined

  if (!image || hasError) {
    const fallbackClass =
      coverFallback === 'main'
        ? styles.coverFallbackMain
        : coverFallback === 'top'
          ? styles.coverFallbackTop
          : coverFallback === 'bottom'
            ? styles.coverFallbackBottom
            : ''

    return (
      <div
        className={`${styles.placeholder} ${className} ${fallbackClass}`}
        style={style}
        aria-hidden="true"
      >
        {!coverFallback && (
          <ImageIcon
            className={styles.placeholderIcon}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        )}
      </div>
    )
  }

  return (
    <img
      className={`${styles.image} ${className}`}
      src={image.src}
      alt={image.alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
    />
  )
}
