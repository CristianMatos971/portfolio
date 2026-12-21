import { ImageOff, Sparkles, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Button, Field, Input } from '../../components/ui'
import { isValidProjectImagePath } from '../../lib/projects/validation'

export function ImageField({
  idPrefix,
  heading,
  image,
  contentLocale,
  suggestedPath,
  srcError,
  copy,
  removeLabel,
  onChange,
  onRemove,
}) {
  const [failedSrc, setFailedSrc] = useState(null)
  const trimmedSrc = String(image?.src ?? '').trim()
  const showPreview = isValidProjectImagePath(trimmedSrc)
  const isMissingFile = showPreview && failedSrc === trimmedSrc

  const handleSrcChange = (nextSrc) => {
    onChange({
      ...image,
      src: nextSrc,
    })
  }

  const handleAltChange = (nextAltValue) => {
    onChange({
      ...image,
      alt: {
        ...image.alt,
        [contentLocale]: nextAltValue,
      },
    })
  }

  return (
    <div className="border-line bg-canvas/50 space-y-3 rounded-xl border p-4">
      {(heading || onRemove) && (
        <div className="flex items-center justify-between gap-2">
          {heading ? (
            <span className="text-ink text-xs font-semibold">{heading}</span>
          ) : (
            <span />
          )}
          {onRemove && (
            <Button variant="ghost" size="xs" onClick={onRemove}>
              <Trash2 className="text-danger h-3.5 w-3.5" />
              {removeLabel ?? copy.removeImage}
            </Button>
          )}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          label={copy.srcLabel}
          htmlFor={`${idPrefix}-src`}
          error={srcError}
          action={
            suggestedPath && trimmedSrc !== suggestedPath ? (
              <button
                type="button"
                onClick={() => handleSrcChange(suggestedPath)}
                className="text-brand inline-flex cursor-pointer items-center gap-1 text-xs font-medium hover:underline"
              >
                <Sparkles className="h-3 w-3" />
                {copy.useSuggestedPath}
              </button>
            ) : null
          }
        >
          <Input
            id={`${idPrefix}-src`}
            value={image.src}
            onChange={(event) => handleSrcChange(event.target.value)}
            placeholder={suggestedPath || copy.srcPlaceholder}
            invalid={Boolean(srcError)}
          />
        </Field>

        <Field
          label={`${copy.altLabel} (${contentLocale.toUpperCase()})`}
          htmlFor={`${idPrefix}-alt-${contentLocale}`}
        >
          <Input
            id={`${idPrefix}-alt-${contentLocale}`}
            value={image.alt?.[contentLocale] ?? ''}
            onChange={(event) => handleAltChange(event.target.value)}
            placeholder={
              contentLocale === 'pt'
                ? copy.altPlaceholderPt
                : copy.altPlaceholderEn
            }
          />
        </Field>
      </div>

      {showPreview && (
        <div className="border-line bg-surface overflow-hidden rounded-xl border">
          {isMissingFile ? (
            <div className="text-warning flex items-center gap-2.5 px-3.5 py-3 text-xs">
              <ImageOff className="h-4 w-4 shrink-0" />
              <span>{copy.missingFileWarning}</span>
            </div>
          ) : (
            <img
              src={trimmedSrc}
              alt={image.alt?.[contentLocale] || image.alt?.pt || trimmedSrc}
              onLoad={() => {
                if (failedSrc === trimmedSrc) {
                  setFailedSrc(null)
                }
              }}
              onError={() => setFailedSrc(trimmedSrc)}
              className="bg-canvas/40 max-h-44 w-full object-contain p-2"
            />
          )}
        </div>
      )}
    </div>
  )
}
