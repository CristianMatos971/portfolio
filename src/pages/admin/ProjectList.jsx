import {
  ChevronDown,
  ChevronUp,
  FolderOpen,
  Image as ImageIcon,
  Link2,
  Pencil,
  Plus,
  Star,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'
import { Badge, Button, Card } from '../../components/ui'
import { useLanguage } from '../../context/languageContext'
import {
  getMissingLocaleFields,
  isValidProjectImagePath,
} from '../../lib/projects/validation'

const STATUS_BADGE_MAP = Object.freeze({
  published: 'success',
  draft: 'neutral',
  archived: 'warning',
})

function CoverThumbnail({ cover, locale, fallbackLabel }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const src = String(cover?.src ?? '').trim()
  const canRender = Boolean(src) && isValidProjectImagePath(src)
  const hasFailed = failedSrc === src

  return (
    <div className="border-line bg-canvas flex h-14 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md border">
      {canRender && !hasFailed ? (
        <img
          src={src}
          alt={cover?.alt?.[locale] || cover?.alt?.pt || src}
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="text-muted/60 flex flex-col items-center gap-0.5">
          <ImageIcon className="h-4 w-4" />
          <span className="text-[10px]">{fallbackLabel}</span>
        </div>
      )}
    </div>
  )
}

export function ProjectList({
  projects,
  onCreate,
  onSelect,
  onMove,
  onRequestDelete,
}) {
  const { lang, t } = useLanguage()
  const copy = t.admin.list

  return (
    <Card
      title={copy.title}
      bodyClassName={projects.length > 0 ? 'p-0' : 'p-6'}
      actions={
        <>
          <Badge variant="neutral">{projects.length}</Badge>
          <Button variant="primary" size="xs" onClick={onCreate}>
            <Plus className="h-3.5 w-3.5" />
            {t.admin.header.newProject}
          </Button>
        </>
      }
    >
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="border-line bg-canvas text-brand mb-3 flex h-11 w-11 items-center justify-center rounded-lg border">
            <FolderOpen className="h-5 w-5" />
          </div>
          <h3 className="text-ink text-sm font-semibold">{copy.emptyTitle}</h3>
          <p className="text-muted mt-1 max-w-sm text-xs">
            {copy.emptyDescription}
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={onCreate}
            className="mt-4"
          >
            <Plus className="h-3.5 w-3.5" />
            {copy.createFirst}
          </Button>
        </div>
      ) : (
        <ul className="divide-line divide-y">
          {projects.map((project, index) => {
            const displayTitle =
              project.title?.[lang] || project.title?.pt || copy.untitled
            const displaySubtitle =
              project.subtitle?.[lang] || project.subtitle?.pt || ''
            const missingEn = getMissingLocaleFields(project, 'en').length > 0
            const totalImages =
              (project.images?.cover ? 1 : 0) +
              (project.images?.gallery?.length ?? 0)
            const totalLinks = project.links?.length ?? 0
            const visibleTechs = project.technologies.slice(0, 4)
            const overflowTechCount =
              project.technologies.length - visibleTechs.length

            return (
              <li
                key={project.id}
                className="hover:bg-surface-hover/40 flex flex-col gap-3 px-4 py-3.5 transition-colors sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="flex items-center justify-between sm:w-14 sm:shrink-0 sm:flex-col sm:justify-center sm:gap-1">
                  <span className="text-muted font-mono text-xs font-semibold">
                    #{project.order}
                  </span>
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      disabled={index === 0}
                      aria-label={copy.moveUp}
                      title={copy.moveUp}
                      onClick={() => onMove(index, 'up')}
                      className="text-muted hover:border-line hover:bg-canvas hover:text-ink inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-transparent transition-colors disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ChevronUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === projects.length - 1}
                      aria-label={copy.moveDown}
                      title={copy.moveDown}
                      onClick={() => onMove(index, 'down')}
                      className="text-muted hover:border-line hover:bg-canvas hover:text-ink inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-transparent transition-colors disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <CoverThumbnail
                  cover={project.images?.cover}
                  locale={lang}
                  fallbackLabel={copy.noCover}
                />

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelect(project.id)}
                      className="text-ink hover:text-brand cursor-pointer truncate text-left text-sm font-semibold transition-colors"
                    >
                      {displayTitle}
                    </button>
                    <Badge
                      variant={STATUS_BADGE_MAP[project.status] ?? 'neutral'}
                    >
                      {t.projects.statuses[project.status] ?? project.status}
                    </Badge>
                    <Badge variant="neutral">
                      {t.projects.categories[project.category] ??
                        project.category}
                    </Badge>
                    {project.featured && (
                      <Badge variant="brand">
                        <Star className="h-3 w-3" />
                        {t.projects.featuredBadge}
                      </Badge>
                    )}
                    {missingEn && (
                      <Badge
                        variant={
                          project.status === 'published' ? 'warning' : 'neutral'
                        }
                      >
                        {copy.missingEnBadge}
                      </Badge>
                    )}
                  </div>

                  {displaySubtitle && (
                    <p className="text-muted truncate text-xs">
                      {displaySubtitle}
                    </p>
                  )}

                  <div className="text-muted flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                    <span className="border-line bg-canvas text-ink/80 rounded border px-1.5 py-0.5 font-mono">
                      {project.id}
                    </span>
                    {project.client && (
                      <span>
                        {copy.clientPrefix}{' '}
                        <strong className="text-ink font-medium">
                          {project.client}
                        </strong>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <ImageIcon className="h-3 w-3" />
                      {totalImages} {copy.imagesLabel}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Link2 className="h-3 w-3" />
                      {totalLinks} {copy.linksLabel}
                    </span>

                    {visibleTechs.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1">
                        {visibleTechs.map((tech) => (
                          <span
                            key={tech}
                            className="border-line bg-canvas text-ink rounded border px-1.5 py-0.5 text-[10px] font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                        {overflowTechCount > 0 && (
                          <span className="text-muted text-[10px] font-medium">
                            +{overflowTechCount}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-end gap-1.5">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onSelect(project.id)}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {copy.edit}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={copy.delete}
                    title={copy.delete}
                    onClick={() => onRequestDelete(project.id)}
                    className="w-8 px-0"
                  >
                    <Trash2 className="text-danger h-3.5 w-3.5" />
                  </Button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
