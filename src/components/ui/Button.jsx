import { Link } from 'react-router-dom'
import { BUTTON_BASE, BUTTON_SIZES, BUTTON_VARIANTS, cx } from './styles'

export function Button({
  type = 'button',
  variant = 'secondary',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={cx(
        BUTTON_BASE,
        BUTTON_VARIANTS[variant] ?? BUTTON_VARIANTS.secondary,
        BUTTON_SIZES[size] ?? BUTTON_SIZES.md,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function ButtonLink({
  to,
  variant = 'secondary',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <Link
      to={to}
      className={cx(
        BUTTON_BASE,
        BUTTON_VARIANTS[variant] ?? BUTTON_VARIANTS.secondary,
        BUTTON_SIZES[size] ?? BUTTON_SIZES.md,
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  )
}
