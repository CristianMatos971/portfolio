import { CONTROL_BASE, CONTROL_INVALID, cx } from './styles'

export function Textarea({ invalid = false, rows = 5, className, ...props }) {
  return (
    <textarea
      rows={rows}
      className={cx(
        CONTROL_BASE,
        'resize-y py-2 leading-relaxed',
        invalid && CONTROL_INVALID,
        className,
      )}
      aria-invalid={invalid || undefined}
      {...props}
    />
  )
}
