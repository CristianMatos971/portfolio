import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  FileEdit,
  Plus,
  RotateCcw,
} from 'lucide-react'
import { useState } from 'react'
import { LanguageToggle } from '../../components/LanguageToggle'
import { ThemeToggle } from '../../components/ThemeToggle'
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  ConfirmDialog,
} from '../../components/ui'
import { useLanguage } from '../../context/languageContext'
import { ProjectForm } from './ProjectForm'
import { ProjectList } from './ProjectList'
import { useProjectsAdmin } from './useProjectsAdmin'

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

      <header className="border-line bg-surface/90 sticky top-0 z-30 border-b backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <ButtonLink to="/" variant="secondary" size="sm">
              <ArrowLeft className="h-4 w-4" />
              {t.admin.header.backToHome}
            </ButtonLink>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-tight sm:text-lg">
                  {t.admin.header.title}
                </h1>
                <Badge variant="brand">{t.admin.header.devBadge}</Badge>
              </div>
              <p className="text-muted hidden text-xs sm:block">
                {t.admin.header.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
            <Button
              variant="secondary"
              size="sm"
              disabled={!canReset}
              onClick={() => setConfirmState({ type: 'reset' })}
            >
              <RotateCcw className="h-4 w-4" />
              {t.admin.header.reset}
            </Button>
            <Button variant="secondary" size="sm" onClick={startCreate}>
              <Plus className="h-4 w-4" />
              {t.admin.header.newProject}
            </Button>
            <Button variant="primary" size="sm" onClick={exportProjects}>
              <Download className="h-4 w-4" />
              {t.admin.header.exportJson}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {hasUnexportedChanges && (
          <div className="border-warning/40 bg-warning/10 text-warning flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="text-xs">
                <p className="font-semibold">{t.admin.banners.dirtyTitle}</p>
                <p className="opacity-90">{t.admin.banners.dirtyDescription}</p>
              </div>
            </div>
            <Button variant="primary" size="xs" onClick={exportProjects}>
              <Download className="h-3.5 w-3.5" />
              {t.admin.header.exportJson}
            </Button>
          </div>
        )}

        {justExported && !hasUnexportedChanges && (
          <div className="border-success/40 bg-success/10 text-success flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{t.admin.banners.exportedMessage}</span>
          </div>
        )}

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ProjectList
              projects={projects}
              activeId={editorMode === 'edit' ? editingId : null}
              onCreate={startCreate}
              onSelect={startEdit}
              onMove={moveProject}
              onRequestDelete={(projectId) =>
                setConfirmState({ type: 'delete', projectId })
              }
            />
          </div>

          <div className="lg:col-span-7">
            {activeProject ? (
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
              <Card>
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="border-line bg-canvas text-muted mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border">
                    <FileEdit className="h-6 w-6" />
                  </div>
                  <h2 className="text-ink text-sm font-semibold">
                    {t.admin.editor.emptySelectionTitle}
                  </h2>
                  <p className="text-muted mt-1 max-w-sm text-xs">
                    {t.admin.editor.emptySelectionDescription}
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={startCreate}
                    className="mt-5"
                  >
                    <Plus className="h-4 w-4" />
                    {t.admin.header.newProject}
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </div>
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
