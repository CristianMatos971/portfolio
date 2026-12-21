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
              className="text-ink text-xs font-medium tracking-wide"
            >
              {label}
              {required && <span className="text-danger ml-1">*</span>}
            </label>
          )}
          {action}
        </div>
      )}
      {children}
      {error ? (
        <p className="text-danger text-xs" role="alert">
          {error}
        </p>
      ) : warning ? (
        <p className="text-warning text-xs">{warning}</p>
      ) : hint ? (
        <p className="text-muted text-xs">{hint}</p>
      ) : null}
    </div>
  )
}
