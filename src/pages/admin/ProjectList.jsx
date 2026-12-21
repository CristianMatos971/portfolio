import {
  ChevronDown,
  ChevronUp,
  FolderOpen,
  Pencil,
  Plus,
  Star,
  Trash2,
} from 'lucide-react'
import { Badge, Button, Card, cx } from '../../components/ui'
import { useLanguage } from '../../context/languageContext'
import { getMissingLocaleFields } from '../../lib/projects/validation'

const STATUS_BADGE_MAP = Object.freeze({
  published: 'success',
  draft: 'neutral',
  archived: 'warning',
})

export function ProjectList({
  projects,
  activeId,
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
      actions={<Badge variant="neutral">{projects.length}</Badge>}
    >
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="border-line bg-canvas text-brand mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border">
            <FolderOpen className="h-6 w-6" />
          </div>
          <h3 className="text-ink text-sm font-semibold">{copy.emptyTitle}</h3>
          <p className="text-muted mt-1 max-w-xs text-xs">
            {copy.emptyDescription}
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={onCreate}
            className="mt-5"
          >
            <Plus className="h-4 w-4" />
            {copy.createFirst}
          </Button>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {projects.map((project, index) => {
            const isSelected = project.id === activeId
            const displayTitle =
              project.title?.[lang] || project.title?.pt || copy.untitled
            const missingEn = getMissingLocaleFields(project, 'en').length > 0

            return (
              <li
                key={project.id}
                className={cx(
                  'rounded-xl border p-3.5 transition-colors',
                  isSelected
                    ? 'border-brand bg-brand/5'
                    : 'border-line bg-canvas/50 hover:bg-surface-hover/50',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelect(project.id)}
                    className="min-w-0 flex-1 cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-ink truncate text-sm font-semibold">
                        {displayTitle}
                      </span>
                    </div>
                    <p className="text-muted mt-0.5 truncate font-mono text-xs">
                      {project.id} · {copy.orderLabel}: {project.order}
                    </p>
                  </button>

                  <div className="flex shrink-0 items-center gap-1">
                    <Button
                      variant="ghost"
                      size="xs"
                      disabled={index === 0}
                      aria-label={copy.moveUp}
                      title={copy.moveUp}
                      onClick={() => onMove(index, 'up')}
                    >
                      <ChevronUp className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="xs"
                      disabled={index === projects.length - 1}
                      aria-label={copy.moveDown}
                      title={copy.moveDown}
                      onClick={() => onMove(index, 'down')}
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="xs"
                      aria-label={copy.edit}
                      title={copy.edit}
                      onClick={() => onSelect(project.id)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="xs"
                      aria-label={copy.delete}
                      title={copy.delete}
                      onClick={() => onRequestDelete(project.id)}
                    >
                      <Trash2 className="text-danger h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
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
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
