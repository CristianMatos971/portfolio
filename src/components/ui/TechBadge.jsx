import { X } from 'lucide-react'
import { getTechnologyLabel } from '../../lib/projects/technologies'
import { cx } from './styles'

export function TechBadge({ id, onRemove, removeAriaLabel, variant = 'default', size = 'sm', className }) {
  const label = getTechnologyLabel(id)

  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded border',
        variant === 'subtle'
          ? 'border-line/80 bg-surface-elevated text-muted px-2.5 py-0.5 font-mono text-[11px]'
          : cx(
              'border-line bg-canvas text-ink font-medium',
              size === 'xs' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-xs',
            ),
        className,
      )}
    >
      <span>{label}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeAriaLabel ? `${removeAriaLabel}: ${label}` : label}
          className="text-muted hover:bg-surface-hover hover:text-danger cursor-pointer rounded p-0.5 transition-colors"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </span>
  )
}
