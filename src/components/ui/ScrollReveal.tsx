import type { ReactNode } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'

interface ScrollRevealProps {
  children: ReactNode
  direction?: 'up' | 'left' | 'right'
  delay?: number
  className?: string
  as?: keyof JSX.IntrinsicElements
}

export default function ScrollReveal({
  children,
  direction = 'up',
  delay,
  className = '',
  as: Tag = 'div',
}: ScrollRevealProps) {
  const ref = useScrollReveal<HTMLElement>()
  const delayClass = delay ? ` reveal-delay-${delay}` : ''

  return (
    // @ts-expect-error - dynamic tag ref typing
    <Tag
      ref={ref}
      className={`reveal reveal-${direction}${delayClass} ${className}`}
    >
      {children}
    </Tag>
  )
}
