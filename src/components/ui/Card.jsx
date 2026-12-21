import { cx } from './styles'

export function Card({
  title,
  description,
  actions,
  className,
  bodyClassName,
  children,
}) {
  const hasHeader = Boolean(title || description || actions)

  return (
    <section
      className={cx('border-line bg-surface rounded-lg border', className)}
    >
      {hasHeader && (
        <div className="border-line bg-canvas/30 flex flex-wrap items-center justify-between gap-2.5 rounded-t-[7px] border-b px-3.5 py-2">
          <div>
            {title && (
              <h2 className="text-ink text-xs font-semibold tracking-wide uppercase">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-muted mt-0.5 text-xs">{description}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className={cx('p-3.5', bodyClassName)}>{children}</div>
    </section>
  )
}
