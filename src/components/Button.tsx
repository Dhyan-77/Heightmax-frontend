import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

interface ButtonProps {
  to?: string
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  children: ReactNode
  type?: 'button' | 'submit'
}

export default function Button({ to, href, onClick, variant = 'primary', children, type = 'button' }: ButtonProps) {
  const className = variant === 'primary' ? 'btn-primary' : 'btn-ghost'

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  )
}
