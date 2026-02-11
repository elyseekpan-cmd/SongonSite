import type { ReactNode } from 'react'
import styles from '../../styles/components/UI.module.css'

interface CardProps {
  children: ReactNode
  className?: string
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      {children}
    </div>
  )
}

export function CardBody({ children, className = '' }: CardProps) {
  return (
    <div className={`${styles.cardBody} ${className}`}>
      {children}
    </div>
  )
}
