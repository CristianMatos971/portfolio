import { useEffect } from 'react'
import { Button } from './Button'

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCancel()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onCancel])

  if (!open) return null

  return (
    <div
      className="bg-canvas/80 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xs"
      onClick={onCancel}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        className="border-line bg-surface w-full max-w-md overflow-hidden rounded-lg border shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="p-5">
          <h3
            id="confirm-dialog-title"
            className="text-ink text-base font-semibold"
          >
            {title}
          </h3>
          {description && (
            <p className="text-muted mt-1.5 text-sm">{description}</p>
          )}
        </div>
        <div className="border-line bg-canvas/40 flex justify-end gap-2 border-t px-5 py-3">
          <Button variant="secondary" size="sm" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={variant} size="sm" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
