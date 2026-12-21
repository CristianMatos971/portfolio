import { BADGE_VARIANTS, cx } from './styles'

export function Badge({ variant = 'neutral', className, children }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] leading-tight font-medium',
        BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.neutral,
        className,
      )}
    >
      {children}
    </span>
  )
}
