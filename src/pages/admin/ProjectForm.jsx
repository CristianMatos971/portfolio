import {
  AlertTriangle,
  CheckCircle2,
  FolderSync,
  ImagePlus,
  Plus,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import {
  Badge,
  Button,
  Card,
  cx,
  Field,
  Input,
  Select,
  Textarea,
  Toggle,
} from '../../components/ui'
import { useLanguage } from '../../context/languageContext'
import {
  cloneProject,
  createEmptyImage,
  getDefaultCoverPath,
  getDefaultGalleryPath,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  rewriteProjectImagePaths,
  slugify,
} from '../../lib/projects/schema'
import {
  getMissingLocaleFields,
  getProjectWarnings,
  isValidSlug,
} from '../../lib/projects/validation'
import { ImageField } from './ImageField'
import { LinksEditor } from './LinksEditor'
import { TechnologiesEditor } from './TechnologiesEditor'

export function ProjectForm({ mode, initialProject, onSave, onCancel }) {
  const { t } = useLanguage()
  const copy = t.admin.editor
  const fieldsCopy = copy.fields
  const validationCopy = t.admin.validation

  const [draft, setDraft] = useState(() => cloneProject(initialProject))
  const [contentLocale, setContentLocale] = useState('pt')
  const [idManuallyEdited, setIdManuallyEdited] = useState(mode === 'edit')
  const [activeFolderSlug, setActiveFolderSlug] = useState(
    mode === 'edit' ? initialProject.id : '',
  )
  const [renamedPathsNotice, setRenamedPathsNotice] = useState(false)
  const [errors, setErrors] = useState({})
  const [savedNotice, setSavedNotice] = useState(false)

  const missingPt = getMissingLocaleFields(draft, 'pt')
  const missingEn = getMissingLocaleFields(draft, 'en')
  const warnings = getProjectWarnings(draft)

  const categoryOptions = PROJECT_CATEGORIES.map((value) => ({
    value,
    label: t.projects.categories[value] ?? value,
  }))

  const statusOptions = PROJECT_STATUSES.map((value) => ({
    value,
    label: t.projects.statuses[value] ?? value,
  }))

  const clearFieldError = (fieldKey) => {
    if (!errors[fieldKey]) return
    setErrors((prev) => {
      const next = { ...prev }
      delete next[fieldKey]
      return next
    })
  }

  const updateDraft = (updater) => {
    setSavedNotice(false)
    setDraft(updater)
  }

  const applyIdPathRewriteIfNeeded = (candidateDraft) => {
    if (mode !== 'edit' || !activeFolderSlug) return candidateDraft
    const trimmedId = candidateDraft.id.trim()
    if (!isValidSlug(trimmedId) || trimmedId === activeFolderSlug) {
      return candidateDraft
    }

    const { project: rewritten, rewrittenCount } = rewriteProjectImagePaths(
      candidateDraft,
      activeFolderSlug,
      trimmedId,
    )
    setActiveFolderSlug(trimmedId)
    if (rewrittenCount > 0) {
      setRenamedPathsNotice(true)
    }
    return rewritten
  }

  const handleIdBlur = () => {
    setDraft((prev) => applyIdPathRewriteIfNeeded(prev))
  }

  const handleTitleChange = (value) => {
    clearFieldError(`title.${contentLocale}`)
    updateDraft((prev) => {
      const shouldSuggestSlug =
        mode === 'create' && !idManuallyEdited && contentLocale === 'pt'
      return {
        ...prev,
        id: shouldSuggestSlug ? slugify(value) : prev.id,
        title: {
          ...prev.title,
          [contentLocale]: value,
        },
      }
    })
  }

  const handleSuggestIdFromTitle = () => {
    const suggested = slugify(draft.title.pt || draft.title.en)
    if (!suggested) return
    clearFieldError('id')
    setIdManuallyEdited(true)
    updateDraft((prev) =>
      applyIdPathRewriteIfNeeded({
        ...prev,
        id: suggested,
      }),
    )
  }

  const handleAddGalleryImage = () => {
    updateDraft((prev) => ({
      ...prev,
      images: {
        ...prev.images,
        gallery: [
          ...prev.images.gallery,
          createEmptyImage(
            getDefaultGalleryPath(prev.id, prev.images.gallery.length),
          ),
        ],
      },
    }))
  }

  const handleGalleryItemChange = (index, nextImage) => {
    clearFieldError(`images.gallery.${index}.src`)
    updateDraft((prev) => ({
      ...prev,
      images: {
        ...prev.images,
        gallery: prev.images.gallery.map((item, idx) =>
          idx === index ? nextImage : item,
        ),
      },
    }))
  }

  const handleGalleryItemRemove = (index) => {
    setErrors({})
    updateDraft((prev) => ({
      ...prev,
      images: {
        ...prev.images,
        gallery: prev.images.gallery.filter((_, idx) => idx !== index),
      },
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const preparedDraft = applyIdPathRewriteIfNeeded(draft)
    if (preparedDraft !== draft) {
      setDraft(preparedDraft)
    }

    const result = onSave(preparedDraft)
    if (!result.ok) {
      setErrors(result.errors)
      setSavedNotice(false)
      const hasPtError = Object.keys(result.errors).some((key) =>
        key.endsWith('.pt'),
      )
      if (hasPtError && contentLocale !== 'pt') {
        setContentLocale('pt')
      }
      return
    }

    setErrors({})
    setSavedNotice(true)
  }

  const errorMessage = (key) =>
    errors[key] ? validationCopy[errors[key]] : undefined

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-ink text-lg font-semibold">
          {mode === 'create' ? copy.createTitle : copy.editTitle}
        </h2>

        <div
          className="border-line bg-surface inline-flex items-center rounded-xl border p-1"
          role="tablist"
          aria-label={copy.contentLocaleLabel}
        >
          <button
            type="button"
            role="tab"
            aria-selected={contentLocale === 'pt'}
            onClick={() => setContentLocale('pt')}
            className={cx(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
              contentLocale === 'pt'
                ? 'bg-brand text-canvas'
                : 'text-muted hover:text-ink',
            )}
          >
            {copy.localePt}
            {missingPt.length > 0 && (
              <span
                className={cx(
                  'h-1.5 w-1.5 rounded-full',
                  contentLocale === 'pt' ? 'bg-canvas' : 'bg-danger',
                )}
              />
            )}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={contentLocale === 'en'}
            onClick={() => setContentLocale('en')}
            className={cx(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
              contentLocale === 'en'
                ? 'bg-brand text-canvas'
                : 'text-muted hover:text-ink',
            )}
          >
            {copy.localeEn}
            {missingEn.length > 0 && (
              <span
                className={cx(
                  'py-0.2 rounded-full px-1.5 text-[10px]',
                  contentLocale === 'en'
                    ? 'bg-canvas/20 text-canvas'
                    : 'bg-canvas text-muted',
                )}
              >
                {copy.localeIncomplete}
              </span>
            )}
          </button>
        </div>
      </div>

      {warnings.length > 0 && (
        <div className="border-warning/30 bg-warning/10 text-warning flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="space-y-1">
            {warnings.map((code) => (
              <p key={code}>{t.admin.warnings[code]}</p>
            ))}
          </div>
        </div>
      )}

      <Card title={copy.sections.localizedCopy}>
        <div className="space-y-4">
          <Field
            label={`${fieldsCopy.title.label} (${contentLocale.toUpperCase()})`}
            htmlFor={`project-title-${contentLocale}`}
            required={contentLocale === 'pt'}
            error={
              contentLocale === 'pt' ? errorMessage('title.pt') : undefined
            }
          >
            <Input
              id={`project-title-${contentLocale}`}
              value={draft.title[contentLocale]}
              onChange={(event) => handleTitleChange(event.target.value)}
              placeholder={
                contentLocale === 'pt'
                  ? fieldsCopy.title.placeholderPt
                  : fieldsCopy.title.placeholderEn
              }
              invalid={contentLocale === 'pt' && Boolean(errors['title.pt'])}
            />
          </Field>

          <Field
            label={`${fieldsCopy.subtitle.label} (${contentLocale.toUpperCase()})`}
            htmlFor={`project-subtitle-${contentLocale}`}
            required={contentLocale === 'pt'}
            error={
              contentLocale === 'pt' ? errorMessage('subtitle.pt') : undefined
            }
          >
            <Input
              id={`project-subtitle-${contentLocale}`}
              value={draft.subtitle[contentLocale]}
              onChange={(event) => {
                clearFieldError(`subtitle.${contentLocale}`)
                updateDraft((prev) => ({
                  ...prev,
                  subtitle: {
                    ...prev.subtitle,
                    [contentLocale]: event.target.value,
                  },
                }))
              }}
              placeholder={
                contentLocale === 'pt'
                  ? fieldsCopy.subtitle.placeholderPt
                  : fieldsCopy.subtitle.placeholderEn
              }
              invalid={contentLocale === 'pt' && Boolean(errors['subtitle.pt'])}
            />
          </Field>

          <Field
            label={`${fieldsCopy.description.label} (${contentLocale.toUpperCase()})`}
            htmlFor={`project-description-${contentLocale}`}
            required={contentLocale === 'pt'}
            hint={fieldsCopy.description.hint}
            error={
              contentLocale === 'pt'
                ? errorMessage('description.pt')
                : undefined
            }
          >
            <Textarea
              id={`project-description-${contentLocale}`}
              rows={7}
              value={draft.description[contentLocale]}
              onChange={(event) => {
                clearFieldError(`description.${contentLocale}`)
                updateDraft((prev) => ({
                  ...prev,
                  description: {
                    ...prev.description,
                    [contentLocale]: event.target.value,
                  },
                }))
              }}
              placeholder={
                contentLocale === 'pt'
                  ? fieldsCopy.description.placeholderPt
                  : fieldsCopy.description.placeholderEn
              }
              invalid={
                contentLocale === 'pt' && Boolean(errors['description.pt'])
              }
              className="font-mono text-xs"
            />
          </Field>
        </div>
      </Card>

      <Card title={copy.sections.identity}>
        <div className="space-y-4">
          <Field
            label={fieldsCopy.id.label}
            htmlFor="project-id"
            required
            hint={fieldsCopy.id.hint}
            error={errorMessage('id')}
            action={
              draft.title.pt.trim() || draft.title.en.trim() ? (
                <button
                  type="button"
                  onClick={handleSuggestIdFromTitle}
                  className="text-brand inline-flex cursor-pointer items-center gap-1 text-xs font-medium hover:underline"
                >
                  <Sparkles className="h-3 w-3" />
                  {fieldsCopy.id.suggestAction}
                </button>
              ) : null
            }
          >
            <Input
              id="project-id"
              value={draft.id}
              onChange={(event) => {
                clearFieldError('id')
                setIdManuallyEdited(true)
                updateDraft((prev) => ({ ...prev, id: event.target.value }))
              }}
              onBlur={handleIdBlur}
              placeholder={fieldsCopy.id.placeholder}
              invalid={Boolean(errors.id)}
              className="font-mono"
            />
          </Field>

          {renamedPathsNotice && (
            <div className="border-brand/30 bg-brand/10 text-brand flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs">
              <FolderSync className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{fieldsCopy.id.renamedNotice}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label={fieldsCopy.category.label}
              htmlFor="project-category"
              required
              error={errorMessage('category')}
            >
              <Select
                id="project-category"
                options={categoryOptions}
                value={draft.category}
                onChange={(event) => {
                  clearFieldError('category')
                  updateDraft((prev) => ({
                    ...prev,
                    category: event.target.value,
                  }))
                }}
                invalid={Boolean(errors.category)}
              />
            </Field>

            <Field
              label={fieldsCopy.status.label}
              htmlFor="project-status"
              required
              error={errorMessage('status')}
            >
              <Select
                id="project-status"
                options={statusOptions}
                value={draft.status}
                onChange={(event) => {
                  clearFieldError('status')
                  updateDraft((prev) => ({
                    ...prev,
                    status: event.target.value,
                  }))
                }}
                invalid={Boolean(errors.status)}
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label={fieldsCopy.client.label}
              htmlFor="project-client"
              hint={fieldsCopy.client.hint}
            >
              <Input
                id="project-client"
                value={draft.client}
                onChange={(event) =>
                  updateDraft((prev) => ({
                    ...prev,
                    client: event.target.value,
                  }))
                }
                placeholder={fieldsCopy.client.placeholder}
              />
            </Field>

            <Field
              label={fieldsCopy.order.label}
              htmlFor="project-order"
              required
              hint={fieldsCopy.order.hint}
              error={errorMessage('order')}
            >
              <Input
                id="project-order"
                type="number"
                step="1"
                value={draft.order}
                onChange={(event) => {
                  clearFieldError('order')
                  const raw = event.target.value
                  updateDraft((prev) => ({
                    ...prev,
                    order: raw === '' ? '' : Number(raw),
                  }))
                }}
                invalid={Boolean(errors.order)}
              />
            </Field>
          </div>

          <Toggle
            id="project-featured"
            checked={draft.featured}
            onChange={(nextChecked) =>
              updateDraft((prev) => ({ ...prev, featured: nextChecked }))
            }
            label={fieldsCopy.featured.label}
            description={fieldsCopy.featured.description}
          />
        </div>
      </Card>

      <Card title={copy.sections.media}>
        <div className="space-y-6">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink text-xs font-medium">
                {fieldsCopy.cover.label}
              </span>
              {!draft.images.cover && (
                <Button
                  variant="secondary"
                  size="xs"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      images: {
                        ...prev.images,
                        cover: createEmptyImage(getDefaultCoverPath(prev.id)),
                      },
                    }))
                  }
                >
                  <ImagePlus className="h-3.5 w-3.5" />
                  {fieldsCopy.cover.addAction}
                </Button>
              )}
            </div>

            {draft.images.cover ? (
              <ImageField
                idPrefix="cover"
                image={draft.images.cover}
                contentLocale={contentLocale}
                suggestedPath={getDefaultCoverPath(draft.id)}
                srcError={errorMessage('images.cover.src')}
                copy={fieldsCopy.image}
                removeLabel={fieldsCopy.cover.removeAction}
                onChange={(nextCover) => {
                  clearFieldError('images.cover.src')
                  updateDraft((prev) => ({
                    ...prev,
                    images: {
                      ...prev.images,
                      cover: nextCover,
                    },
                  }))
                }}
                onRemove={() => {
                  clearFieldError('images.cover.src')
                  updateDraft((prev) => ({
                    ...prev,
                    images: {
                      ...prev.images,
                      cover: null,
                    },
                  }))
                }}
              />
            ) : (
              <p className="text-muted text-xs">{fieldsCopy.cover.emptyHint}</p>
            )}
          </div>

          <div className="border-line space-y-3 border-t pt-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink text-xs font-medium">
                {fieldsCopy.gallery.label}
              </span>
              <Button
                variant="secondary"
                size="xs"
                onClick={handleAddGalleryImage}
              >
                <Plus className="h-3.5 w-3.5" />
                {fieldsCopy.gallery.addAction}
              </Button>
            </div>

            {draft.images.gallery.length === 0 ? (
              <p className="text-muted text-xs">
                {fieldsCopy.gallery.emptyHint}
              </p>
            ) : (
              <div className="space-y-3">
                {draft.images.gallery.map((item, index) => (
                  <ImageField
                    key={index}
                    idPrefix={`gallery-${index}`}
                    heading={`${fieldsCopy.gallery.itemPrefix} ${index + 1}`}
                    image={item}
                    contentLocale={contentLocale}
                    suggestedPath={getDefaultGalleryPath(draft.id, index)}
                    srcError={errorMessage(`images.gallery.${index}.src`)}
                    copy={fieldsCopy.image}
                    onChange={(nextImg) =>
                      handleGalleryItemChange(index, nextImg)
                    }
                    onRemove={() => handleGalleryItemRemove(index)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>

      <Card title={copy.sections.technologies}>
        <TechnologiesEditor
          technologies={draft.technologies}
          copy={fieldsCopy.technologies}
          onChange={(nextTechs) =>
            updateDraft((prev) => ({ ...prev, technologies: nextTechs }))
          }
        />
      </Card>

      <Card title={copy.sections.links}>
        <LinksEditor
          links={draft.links}
          contentLocale={contentLocale}
          errors={errors}
          validationCopy={validationCopy}
          copy={fieldsCopy.links}
          onChange={(nextLinks) => {
            setErrors((prev) => {
              const cleaned = { ...prev }
              for (const key of Object.keys(cleaned)) {
                if (key.startsWith('links.')) delete cleaned[key]
              }
              return cleaned
            })
            updateDraft((prev) => ({ ...prev, links: nextLinks }))
          }}
        />
      </Card>

      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="border-danger/40 bg-danger/10 text-danger flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{validationCopy.summary}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div>
          {savedNotice && (
            <Badge variant="success">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {copy.actions.savedFeedback}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={onCancel}>
            {copy.actions.cancel}
          </Button>
          <Button type="submit" variant="primary">
            {mode === 'create'
              ? copy.actions.saveCreate
              : copy.actions.saveUpdate}
          </Button>
        </div>
      </div>
    </form>
  )
}
