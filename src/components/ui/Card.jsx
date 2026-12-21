import { cx } from './styles'

export function Card({ title, description, actions, className, children }) {
  const hasHeader = Boolean(title || description || actions)

  return (
    <section
      className={cx(
        'rounded-2xl border border-line bg-surface p-5 sm:p-6',
        className,
      )}
    >
      {hasHeader && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && (
              <h2 className="text-base font-semibold text-ink">{title}</h2>
            )}
            {description && (
              <p className="mt-0.5 text-xs text-muted">{description}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  )
}
