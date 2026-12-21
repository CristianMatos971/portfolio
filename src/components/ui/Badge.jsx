import { BADGE_VARIANTS, cx } from './styles'

export function Badge({ variant = 'neutral', className, children }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.neutral,
        className,
      )}
    >
      {children}
    </span>
  )
}
