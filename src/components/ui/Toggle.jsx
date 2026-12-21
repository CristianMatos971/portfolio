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
    <div className="border-line bg-canvas flex items-center justify-between gap-3 rounded-md border px-3 py-2">
      <div className="min-w-0">
        {label && (
          <label
            htmlFor={id}
            className="text-ink block cursor-pointer text-xs font-medium"
          >
            {label}
          </label>
        )}
        {description && (
          <p className="text-muted mt-0.5 text-[11px] leading-snug">
            {description}
          </p>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cx(
          'focus-visible:ring-brand/40 relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50',
          checked
            ? 'border-brand bg-brand'
            : 'border-line bg-surface hover:bg-surface-hover',
        )}
      >
        <span
          className={cx(
            'inline-block h-3.5 w-3.5 rounded-full transition-transform',
            checked ? 'bg-canvas translate-x-4' : 'bg-muted translate-x-0.5',
          )}
        />
      </button>
    </div>
  )
}
