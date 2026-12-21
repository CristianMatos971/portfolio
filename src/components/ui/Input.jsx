import { CONTROL_BASE, CONTROL_INVALID, cx } from './styles'

export function Input({ invalid = false, className, ...props }) {
  return (
    <input
      className={cx('h-9', CONTROL_BASE, invalid && CONTROL_INVALID, className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  )
}
