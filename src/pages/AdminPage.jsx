import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  Plus,
  RotateCcw,
} from 'lucide-react'
import { useState } from 'react'
import { LanguageToggle } from '../components/LanguageToggle'
import { ThemeToggle } from '../components/ThemeToggle'
import { ProjectForm } from '../components/admin/ProjectForm'
import { ProjectList } from '../components/admin/ProjectList'
import { useProjectsAdmin } from '../components/admin/useProjectsAdmin'
import { Badge, Button, ButtonLink, ConfirmDialog } from '../components/ui'
import { useLanguage } from '../context/languageContext'

export default function AdminPage() {
  const { t } = useLanguage()
  const {
    projects,
    editorMode,
    editingId,
    activeProject,
    hasUnexportedChanges,
    canReset,
    justExported,
    justSaved,
    startCreate,
    startEdit,
    closeEditor,
    saveProject,
    deleteProject,
    moveProject,
    resetProjects,
    exportProjects,
  } = useProjectsAdmin()

  const [confirmState, setConfirmState] = useState(null)
  const isEditing = Boolean(activeProject)

  const handleConfirm = () => {
    if (!confirmState) return
    if (confirmState.type === 'delete') {
      deleteProject(confirmState.projectId)
    } else if (confirmState.type === 'reset') {
      resetProjects()
    }
    setConfirmState(null)
  }

  const dialogCopy =
    confirmState?.type === 'reset'
      ? t.admin.dialogs.reset
      : t.admin.dialogs.delete

  return (
    <div className="bg-canvas text-ink min-h-screen transition-colors">
      <title>{t.admin.meta.title}</title>

      <header className="border-line bg-surface/95 sticky top-0 z-30 h-14 border-b backdrop-blur-xs">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <ButtonLink to="/" variant="secondary" size="sm">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {t.admin.header.backToHome}
              </span>
            </ButtonLink>
            <span className="bg-line h-4 w-px" />
            <h1 className="truncate text-sm font-semibold tracking-tight sm:text-base">
              {t.admin.header.title}
            </h1>
            <Badge variant="brand">{t.admin.header.devBadge}</Badge>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
            <Button
              variant="secondary"
              size="sm"
              disabled={!canReset}
              onClick={() => setConfirmState({ type: 'reset' })}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{t.admin.header.reset}</span>
            </Button>
            <Button
              variant={isEditing ? 'secondary' : 'primary'}
              size="sm"
              onClick={exportProjects}
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {t.admin.header.exportJson}
              </span>
            </Button>
            {!isEditing && (
              <Button variant="primary" size="sm" onClick={startCreate}>
                <Plus className="h-3.5 w-3.5" />
                {t.admin.header.newProject}
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-3 px-4 py-4 sm:px-6">
        {hasUnexportedChanges && (
          <div className="border-warning/40 bg-warning/10 text-warning flex flex-wrap items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-xs">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                <strong className="font-semibold">
                  {t.admin.banners.dirtyTitle}:
                </strong>{' '}
                {t.admin.banners.dirtyDescription}
              </span>
            </div>
            <Button variant="primary" size="xs" onClick={exportProjects}>
              <Download className="h-3 w-3" />
              {t.admin.header.exportJson}
            </Button>
          </div>
        )}

        {justSaved && !isEditing && (
          <div className="border-success/40 bg-success/10 text-success flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span>{t.admin.banners.savedMessage}</span>
          </div>
        )}

        {justExported && !hasUnexportedChanges && (
          <div className="border-success/40 bg-success/10 text-success flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{t.admin.banners.exportedMessage}</span>
          </div>
        )}

        {isEditing ? (
          <ProjectForm
            key={
              editorMode === 'create'
                ? `create-${projects.length}`
                : `edit-${editingId}`
            }
            mode={editorMode}
            initialProject={activeProject}
            onSave={saveProject}
            onCancel={closeEditor}
          />
        ) : (
          <ProjectList
            projects={projects}
            onCreate={startCreate}
            onSelect={startEdit}
            onMove={moveProject}
            onRequestDelete={(projectId) =>
              setConfirmState({ type: 'delete', projectId })
            }
          />
        )}
      </main>

      <ConfirmDialog
        open={Boolean(confirmState)}
        title={dialogCopy.title}
        description={dialogCopy.description}
        confirmLabel={dialogCopy.confirm}
        cancelLabel={dialogCopy.cancel}
        variant="danger"
        onConfirm={handleConfirm}
        onCancel={() => setConfirmState(null)}
      />
    </div>
  )
}
