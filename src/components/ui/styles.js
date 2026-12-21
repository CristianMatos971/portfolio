export function cx(...classes) {
  return classes.filter(Boolean).join(' ')
}

export const CONTROL_BASE =
  'w-full rounded-xl border border-line bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none disabled:cursor-not-allowed disabled:opacity-50'

export const CONTROL_INVALID = 'border-danger focus:border-danger'

export const BUTTON_BASE =
  'inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:cursor-not-allowed disabled:opacity-50'

export const BUTTON_VARIANTS = Object.freeze({
  primary: 'bg-brand text-canvas hover:opacity-90',
  secondary: 'border border-line bg-surface text-ink hover:bg-surface-hover',
  ghost: 'text-muted hover:bg-surface-hover hover:text-ink',
  danger: 'border border-danger/40 bg-danger/10 text-danger hover:bg-danger/20',
})

export const BUTTON_SIZES = Object.freeze({
  xs: 'h-7 rounded-lg px-2.5 text-xs',
  sm: 'h-8 rounded-xl px-3 text-xs',
  md: 'h-10 rounded-xl px-4 text-sm',
})

export const BADGE_VARIANTS = Object.freeze({
  neutral: 'border-line bg-canvas text-muted',
  brand: 'border-brand/30 bg-brand/10 text-brand',
  success: 'border-success/30 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/10 text-warning',
  danger: 'border-danger/30 bg-danger/10 text-danger',
})
