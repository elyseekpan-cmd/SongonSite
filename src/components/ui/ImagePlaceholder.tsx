import styles from '../../styles/components/UI.module.css'

interface ImagePlaceholderProps {
  alt: string
  aspectRatio?: string
  className?: string
}

export default function ImagePlaceholder({
  alt,
  aspectRatio,
  className = '',
}: ImagePlaceholderProps) {
  return (
    <div
      className={`${styles.imagePlaceholder} ${className}`}
      role="img"
      aria-label={alt}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <div className={styles.imagePlaceholderInner}>
        <span className={styles.imagePlaceholderIcon}>&#128247;</span>
        <span>{alt}</span>
      </div>
    </div>
  )
}
