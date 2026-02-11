import type { ReactNode } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import styles from '../../styles/components/UI.module.css'

interface SectionTitleProps {
  children: ReactNode
  subtitle?: string
}

export default function SectionTitle({ children, subtitle }: SectionTitleProps) {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <div className={`${styles.sectionTitle} reveal reveal-up`} ref={ref}>
      <h2>{children}</h2>
      <div className={styles.sectionTitleLine} />
      {subtitle && <p className={styles.sectionTitleSub}>{subtitle}</p>}
    </div>
  )
}
