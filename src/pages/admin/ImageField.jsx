import { Image as ImageIcon, ImageOff, Sparkles, Trash2 } from 'lucide-react'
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
    <div className="border-line bg-canvas/40 rounded-md border p-2.5">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start">
        <div className="border-line bg-surface flex h-12 w-20 shrink-0 items-center justify-center overflow-hidden rounded border sm:mt-4.5">
          {!showPreview ? (
            <ImageIcon className="text-muted/40 h-4 w-4" />
          ) : isMissingFile ? (
            <ImageOff
              className="text-warning h-4 w-4"
              title={copy.missingFileWarning}
            />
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
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="grid gap-2 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <Field
                label={
                  heading ? `${heading} · ${copy.srcLabel}` : copy.srcLabel
                }
                htmlFor={`${idPrefix}-src`}
                error={srcError}
                action={
                  suggestedPath && trimmedSrc !== suggestedPath ? (
                    <button
                      type="button"
                      onClick={() => handleSrcChange(suggestedPath)}
                      className="text-brand inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium hover:underline"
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
                  className="font-mono text-xs"
                />
              </Field>
            </div>

            <div className="flex items-start gap-2 sm:col-span-6">
              <Field
                label={`${copy.altLabel} (${contentLocale.toUpperCase()})`}
                htmlFor={`${idPrefix}-alt-${contentLocale}`}
                className="min-w-0 flex-1"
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

              {onRemove && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onRemove}
                  aria-label={removeLabel ?? copy.removeImage}
                  title={removeLabel ?? copy.removeImage}
                  className="mt-5 h-9 w-8 shrink-0 px-0"
                >
                  <Trash2 className="text-danger h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {isMissingFile && (
            <p className="text-warning flex items-center gap-1.5 text-[11px]">
              <ImageOff className="h-3.5 w-3.5 shrink-0" />
              <span>{copy.missingFileWarning}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
