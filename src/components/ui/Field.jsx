import { cx } from './styles'

export function Field({
  label,
  htmlFor,
  required = false,
  hint,
  error,
  warning,
  action,
  className,
  children,
}) {
  return (
    <div className={cx('space-y-1.5', className)}>
      {(label || action) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={htmlFor}
              className="text-xs font-medium tracking-wide text-ink"
            >
              {label}
              {required && <span className="ml-1 text-danger">*</span>}
            </label>
          )}
          {action}
        </div>
      )}
      {children}
      {error ? (
        <p className="text-xs text-danger" role="alert">
          {error}
        </p>
      ) : warning ? (
        <p className="text-xs text-warning">{warning}</p>
      ) : hint ? (
        <p className="text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  )
}
