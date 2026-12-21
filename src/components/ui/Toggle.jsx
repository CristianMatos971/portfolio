import { cx } from './styles'

export function Toggle({
  id,
  checked,
  onChange,
  label,
  description,
  disabled = false,
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-line bg-canvas px-3.5 py-2.5">
      <div className="min-w-0">
        {label && (
          <label
            htmlFor={id}
            className="block cursor-pointer text-sm font-medium text-ink"
          >
            {label}
          </label>
        )}
        {description && <p className="text-xs text-muted">{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cx(
          'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:cursor-not-allowed disabled:opacity-50',
          checked
            ? 'border-brand bg-brand'
            : 'border-line bg-surface hover:bg-surface-hover',
        )}
      >
        <span
          className={cx(
            'inline-block h-4 w-4 rounded-full transition-transform',
            checked ? 'translate-x-5 bg-canvas' : 'translate-x-1 bg-muted',
          )}
        />
      </button>
    </div>
  )
}
