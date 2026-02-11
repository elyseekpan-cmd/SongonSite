import type { ReactNode, ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import styles from '../../styles/components/UI.module.css'

type Variant = 'primary' | 'secondary' | 'outline'

interface ButtonBaseProps {
  children: ReactNode
  variant?: Variant
  className?: string
}

interface ButtonProps extends ButtonBaseProps, ButtonHTMLAttributes<HTMLButtonElement> {
  to?: undefined
}

interface LinkButtonProps extends ButtonBaseProps {
  to: string
}

const variantMap: Record<Variant, string> = {
  primary: styles.btnPrimary,
  secondary: styles.btnSecondary,
  outline: styles.btnOutline,
}

export default function Button(props: ButtonProps | LinkButtonProps) {
  const { children, variant = 'primary', className = '', ...rest } = props
  const cls = `${styles.btn} ${variantMap[variant]} ${className}`

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={cls}>
        {children}
      </Link>
    )
  }

  const { to: _, ...buttonProps } = rest as ButtonProps
  return (
    <button className={cls} {...buttonProps}>
      {children}
    </button>
  )
}
