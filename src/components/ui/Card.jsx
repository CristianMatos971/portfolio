import { cx } from './styles'

export function Card({ title, description, actions, className, children }) {
  const hasHeader = Boolean(title || description || actions)

  return (
    <section
      className={cx(
        'border-line bg-surface rounded-2xl border p-5 sm:p-6',
        className,
      )}
    >
      {hasHeader && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && (
              <h2 className="text-ink text-base font-semibold">{title}</h2>
            )}
            {description && (
              <p className="text-muted mt-0.5 text-xs">{description}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  )
}
