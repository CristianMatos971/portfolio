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
    <div className="space-y-3">
      {links.length === 0 ? (
        <p className="text-muted text-xs">{copy.emptyHint}</p>
      ) : (
        <div className="space-y-3">
          {links.map((link, index) => {
            const labelErrorCode = errors[`links.${index}.label.pt`]
            const urlErrorCode = errors[`links.${index}.url`]

            return (
              <div
                key={index}
                className="border-line bg-canvas/50 space-y-3 rounded-xl border p-4"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field
                    label={`${copy.labelField} (${contentLocale.toUpperCase()})`}
                    htmlFor={`link-${index}-label-${contentLocale}`}
                    required={contentLocale === 'pt'}
                    error={
                      labelErrorCode
                        ? validationCopy[labelErrorCode]
                        : undefined
                    }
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
                    />
                  </Field>
                </div>

                <div className="flex justify-end">
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleRemove(index)}
                  >
                    <Trash2 className="text-danger h-3.5 w-3.5" />
                    {copy.removeAction}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Button variant="secondary" size="sm" onClick={handleAdd}>
        <Plus className="h-4 w-4" />
        {copy.addAction}
      </Button>
    </div>
  )
}
