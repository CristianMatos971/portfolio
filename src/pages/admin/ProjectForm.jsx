import {
  AlertTriangle,
  ArrowLeft,
  Check,
  FolderSync,
  ImagePlus,
  Plus,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import {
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
    setDraft((prev) => {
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
    setDraft((prev) =>
      applyIdPathRewriteIfNeeded({
        ...prev,
        id: suggested,
      }),
    )
  }

  const handleAddGalleryImage = () => {
    setDraft((prev) => ({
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
    setDraft((prev) => ({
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
    setDraft((prev) => ({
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
      const hasPtError = Object.keys(result.errors).some((key) =>
        key.endsWith('.pt'),
      )
      if (hasPtError && contentLocale !== 'pt') {
        setContentLocale('pt')
      }
    }
  }

  const errorMessage = (key) =>
    errors[key] ? validationCopy[errors[key]] : undefined

  const headerTitle =
    mode === 'create'
      ? copy.createTitle
      : `${copy.editTitle}: ${draft.title.pt || draft.id}`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className="border-line bg-surface/95 sticky top-14 z-20 flex flex-wrap items-center justify-between gap-2.5 rounded-lg border px-3.5 py-2 backdrop-blur-xs">
        <div className="flex min-w-0 items-center gap-2.5">
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <ArrowLeft className="h-3.5 w-3.5" />
            {copy.backToList}
          </Button>
          <span className="bg-line h-4 w-px" />
          <h2 className="text-ink truncate text-sm font-semibold">
            {headerTitle}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="border-line bg-canvas inline-flex items-center rounded-md border p-0.5"
            role="tablist"
            aria-label={copy.contentLocaleLabel}
          >
            <button
              type="button"
              role="tab"
              aria-selected={contentLocale === 'pt'}
              onClick={() => setContentLocale('pt')}
              className={cx(
                'inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors',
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
                'inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors',
                contentLocale === 'en'
                  ? 'bg-brand text-canvas'
                  : 'text-muted hover:text-ink',
              )}
            >
              {copy.localeEn}
              {missingEn.length > 0 && (
                <span
                  className={cx(
                    'rounded px-1 text-[10px]',
                    contentLocale === 'en'
                      ? 'bg-canvas/20 text-canvas'
                      : 'bg-surface text-muted',
                  )}
                >
                  {copy.localeIncomplete}
                </span>
              )}
            </button>
          </div>

          <Button variant="secondary" size="sm" onClick={onCancel}>
            {copy.actions.cancel}
          </Button>
          <Button type="submit" variant="primary" size="sm">
            <Check className="h-3.5 w-3.5" />
            {mode === 'create'
              ? copy.actions.saveCreate
              : copy.actions.saveUpdate}
          </Button>
        </div>
      </div>

      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="border-danger/40 bg-danger/10 text-danger flex items-center gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{validationCopy.summary}</span>
        </div>
      )}

      {warnings.length > 0 && (
        <div className="border-warning/30 bg-warning/10 text-warning flex items-start gap-2 rounded-md border px-3.5 py-2.5 text-xs">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <div className="space-y-0.5">
            {warnings.map((code) => (
              <p key={code}>{t.admin.warnings[code]}</p>
            ))}
          </div>
        </div>
      )}

      <div className="grid items-start gap-3 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <Card title={copy.sections.localizedCopy}>
            <div className="space-y-2.5">
              <div className="grid gap-2.5 sm:grid-cols-2">
                <Field
                  label={`${fieldsCopy.title.label} (${contentLocale.toUpperCase()})`}
                  htmlFor={`project-title-${contentLocale}`}
                  required={contentLocale === 'pt'}
                  error={
                    contentLocale === 'pt'
                      ? errorMessage('title.pt')
                      : undefined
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
                    invalid={
                      contentLocale === 'pt' && Boolean(errors['title.pt'])
                    }
                  />
                </Field>

                <Field
                  label={`${fieldsCopy.subtitle.label} (${contentLocale.toUpperCase()})`}
                  htmlFor={`project-subtitle-${contentLocale}`}
                  required={contentLocale === 'pt'}
                  error={
                    contentLocale === 'pt'
                      ? errorMessage('subtitle.pt')
                      : undefined
                  }
                >
                  <Input
                    id={`project-subtitle-${contentLocale}`}
                    value={draft.subtitle[contentLocale]}
                    onChange={(event) => {
                      clearFieldError(`subtitle.${contentLocale}`)
                      setDraft((prev) => ({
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
                    invalid={
                      contentLocale === 'pt' && Boolean(errors['subtitle.pt'])
                    }
                  />
                </Field>
              </div>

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
                  rows={4}
                  value={draft.description[contentLocale]}
                  onChange={(event) => {
                    clearFieldError(`description.${contentLocale}`)
                    setDraft((prev) => ({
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

          <Card
            title={copy.sections.media}
            actions={
              <div className="flex items-center gap-2">
                {!draft.images.cover && (
                  <Button
                    variant="secondary"
                    size="xs"
                    onClick={() =>
                      setDraft((prev) => ({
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
                <Button
                  variant="secondary"
                  size="xs"
                  onClick={handleAddGalleryImage}
                >
                  <Plus className="h-3.5 w-3.5" />
                  {fieldsCopy.gallery.addAction}
                </Button>
              </div>
            }
          >
            <div className="space-y-3">
              <div className="space-y-1.5">
                <span className="text-ink block text-xs font-medium">
                  {fieldsCopy.cover.label}
                </span>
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
                      setDraft((prev) => ({
                        ...prev,
                        images: {
                          ...prev.images,
                          cover: nextCover,
                        },
                      }))
                    }}
                    onRemove={() => {
                      clearFieldError('images.cover.src')
                      setDraft((prev) => ({
                        ...prev,
                        images: {
                          ...prev.images,
                          cover: null,
                        },
                      }))
                    }}
                  />
                ) : (
                  <p className="text-muted text-xs">
                    {fieldsCopy.cover.emptyHint}
                  </p>
                )}
              </div>

              <div className="border-line space-y-1.5 border-t pt-2.5">
                <span className="text-ink block text-xs font-medium">
                  {fieldsCopy.gallery.label} ({draft.images.gallery.length})
                </span>
                {draft.images.gallery.length === 0 ? (
                  <p className="text-muted text-xs">
                    {fieldsCopy.gallery.emptyHint}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {draft.images.gallery.map((item, index) => (
                      <ImageField
                        key={index}
                        idPrefix={`gallery-${index}`}
                        heading={`#${index + 1}`}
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
        </div>

        <div className="space-y-3 lg:col-span-5">
          <Card title={copy.sections.identity}>
            <div className="space-y-2.5">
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
                      className="text-brand inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium hover:underline"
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
                    setDraft((prev) => ({ ...prev, id: event.target.value }))
                  }}
                  onBlur={handleIdBlur}
                  placeholder={fieldsCopy.id.placeholder}
                  invalid={Boolean(errors.id)}
                  className="font-mono text-xs"
                />
              </Field>

              {renamedPathsNotice && (
                <div className="border-brand/30 bg-brand/10 text-brand flex items-start gap-2 rounded-md border px-3 py-2 text-[11px]">
                  <FolderSync className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{fieldsCopy.id.renamedNotice}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5">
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
                      setDraft((prev) => ({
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
                      setDraft((prev) => ({
                        ...prev,
                        status: event.target.value,
                      }))
                    }}
                    invalid={Boolean(errors.status)}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-[88px_1fr] gap-2.5">
                <Field
                  label={fieldsCopy.order.label}
                  htmlFor="project-order"
                  required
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
                      setDraft((prev) => ({
                        ...prev,
                        order: raw === '' ? '' : Number(raw),
                      }))
                    }}
                    invalid={Boolean(errors.order)}
                    className="font-mono"
                  />
                </Field>

                <Field label={fieldsCopy.client.label} htmlFor="project-client">
                  <Input
                    id="project-client"
                    value={draft.client}
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        client: event.target.value,
                      }))
                    }
                    placeholder={fieldsCopy.client.placeholder}
                  />
                </Field>
              </div>

              <Toggle
                id="project-featured"
                checked={draft.featured}
                onChange={(nextChecked) =>
                  setDraft((prev) => ({ ...prev, featured: nextChecked }))
                }
                label={fieldsCopy.featured.label}
                description={fieldsCopy.featured.description}
              />
            </div>
          </Card>

          <Card title={copy.sections.technologies}>
            <TechnologiesEditor
              technologies={draft.technologies}
              error={errorMessage('technologies')}
              copy={fieldsCopy.technologies}
              onChange={(nextTechs) => {
                clearFieldError('technologies')
                setDraft((prev) => ({ ...prev, technologies: nextTechs }))
              }}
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
                setDraft((prev) => ({ ...prev, links: nextLinks }))
              }}
            />
          </Card>
        </div>
      </div>
    </form>
  )
}
