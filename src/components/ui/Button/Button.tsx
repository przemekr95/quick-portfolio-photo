import type { ButtonHTMLAttributes } from 'react'
import styles from './Button.module.scss'

type Variant = 'primary' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  as?: 'button' | 'a'
  href?: string
}

export default function Button({ variant = 'primary', as: Tag = 'button', href, children, className, ...props }: ButtonProps) {
  const cls = `${styles.button} ${styles[`button--${variant}`]} ${className ?? ''}`

  if (Tag === 'a' && href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
