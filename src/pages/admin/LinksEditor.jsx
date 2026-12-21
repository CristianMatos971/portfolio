import { Plus, Trash2 } from 'lucide-react'
import { Button, Field, Input } from '../../components/ui'
import { createEmptyLink } from '../../lib/projects/schema'

export function LinksEditor({
  links,
  contentLocale,
  errors,
  validationCopy,
  copy,
  onChange,
}) {
  const handleAdd = () => {
    onChange([...links, createEmptyLink()])
  }

  const handleRemove = (indexToRemove) => {
    onChange(links.filter((_, idx) => idx !== indexToRemove))
  }

  const handleLabelChange = (index, value) => {
    onChange(
      links.map((item, idx) =>
        idx === index
          ? {
              ...item,
              label: {
                ...item.label,
                [contentLocale]: value,
              },
            }
          : item,
      ),
    )
  }

  const handleUrlChange = (index, value) => {
    onChange(
      links.map((item, idx) =>
        idx === index ? { ...item, url: value } : item,
      ),
    )
  }

  return (
    <div className="space-y-2.5">
      {links.length === 0 ? (
        <p className="text-muted text-xs">{copy.emptyHint}</p>
      ) : (
        <div className="space-y-2.5">
          {links.map((link, index) => {
            const labelErrorCode = errors[`links.${index}.label.pt`]
            const urlErrorCode = errors[`links.${index}.url`]

            return (
              <div
                key={index}
                className="border-line bg-canvas/40 space-y-2 rounded-md border p-2.5"
              >
                <div className="flex items-start gap-2">
                  <Field
                    label={`${copy.labelField} (${contentLocale.toUpperCase()})`}
                    htmlFor={`link-${index}-label-${contentLocale}`}
                    required={contentLocale === 'pt'}
                    error={
                      labelErrorCode
                        ? validationCopy[labelErrorCode]
                        : undefined
                    }
                    className="min-w-0 flex-1"
                  >
                    <Input
                      id={`link-${index}-label-${contentLocale}`}
                      value={link.label?.[contentLocale] ?? ''}
                      onChange={(event) =>
                        handleLabelChange(index, event.target.value)
                      }
                      placeholder={
                        contentLocale === 'pt'
                          ? copy.labelPlaceholderPt
                          : copy.labelPlaceholderEn
                      }
                      invalid={Boolean(labelErrorCode)}
                    />
                  </Field>

                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleRemove(index)}
                    aria-label={copy.removeAction}
                    title={copy.removeAction}
                    className="mt-5.5 h-9 w-8 shrink-0 px-0"
                  >
                    <Trash2 className="text-danger h-3.5 w-3.5" />
                  </Button>
                </div>

                <Field
                  label={copy.urlField}
                  htmlFor={`link-${index}-url`}
                  required
                  error={
                    urlErrorCode ? validationCopy[urlErrorCode] : undefined
                  }
                >
                  <Input
                    id={`link-${index}-url`}
                    type="url"
                    value={link.url}
                    onChange={(event) =>
                      handleUrlChange(index, event.target.value)
                    }
                    placeholder={copy.urlPlaceholder}
                    invalid={Boolean(urlErrorCode)}
                    className="font-mono text-xs"
                  />
                </Field>
              </div>
            )
          })}
        </div>
      )}

      <Button variant="secondary" size="xs" onClick={handleAdd}>
        <Plus className="h-3.5 w-3.5" />
        {copy.addAction}
      </Button>
    </div>
  )
}
