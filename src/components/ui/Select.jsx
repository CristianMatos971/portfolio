import { CONTROL_BASE, CONTROL_INVALID, cx } from './styles'

export function Select({
  options = [],
  invalid = false,
  className,
  children,
  ...props
}) {
  return (
    <select
      className={cx('h-9', CONTROL_BASE, invalid && CONTROL_INVALID, className)}
      aria-invalid={invalid || undefined}
      {...props}
    >
      {children ??
        options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
    </select>
  )
}
