import { useCallback, useEffect, useMemo, useState } from 'react'
import projectsDocument from '../../data/projects.json'
import { downloadJsonFile } from '../../lib/projects/download'
import { createEmptyProject } from '../../lib/projects/schema'
import {
  normalizeProject,
  parseInitialProjects,
  reorderProjects,
  serializeProjectsDocument,
  sortProjects,
} from '../../lib/projects/serialization'
import {
  getProjectWarnings,
  validateProject,
} from '../../lib/projects/validation'

export function useProjectsAdmin() {
  const bundledProjects = useMemo(
    () => parseInitialProjects(projectsDocument),
    [],
  )
  const bundledSnapshot = useMemo(
    () => serializeProjectsDocument(bundledProjects),
    [bundledProjects],
  )

  const [projects, setProjects] = useState(bundledProjects)
  const [lastExportedSnapshot, setLastExportedSnapshot] =
    useState(bundledSnapshot)
  const [justExported, setJustExported] = useState(false)
  const [justSaved, setJustSaved] = useState(false)
  const [editorState, setEditorState] = useState({
    mode: 'idle',
    editingId: null,
  })

  const currentSnapshot = useMemo(
    () => serializeProjectsDocument(projects),
    [projects],
  )
  const hasUnexportedChanges = currentSnapshot !== lastExportedSnapshot
  const canReset = currentSnapshot !== bundledSnapshot

  useEffect(() => {
    if (!hasUnexportedChanges) return undefined
    const handleBeforeUnload = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [hasUnexportedChanges])

  const nextSuggestedOrder = useMemo(() => {
    if (projects.length === 0) return 1
    return Math.max(...projects.map((item) => item.order)) + 1
  }, [projects])

  const activeProject = useMemo(() => {
    if (editorState.mode === 'create') {
      return createEmptyProject(nextSuggestedOrder)
    }
    if (editorState.mode === 'edit' && editorState.editingId) {
      return projects.find((item) => item.id === editorState.editingId) ?? null
    }
    return null
  }, [editorState, nextSuggestedOrder, projects])

  const startCreate = useCallback(() => {
    setJustSaved(false)
    setEditorState({ mode: 'create', editingId: null })
  }, [])

  const startEdit = useCallback((projectId) => {
    setJustSaved(false)
    setEditorState({ mode: 'edit', editingId: projectId })
  }, [])

  const closeEditor = useCallback(() => {
    setEditorState({ mode: 'idle', editingId: null })
  }, [])

  const saveProject = useCallback(
    (draft) => {
      const targetId =
        editorState.mode === 'edit' ? editorState.editingId : null
      const validation = validateProject(draft, projects, targetId)
      if (!validation.valid) {
        return { ok: false, errors: validation.errors }
      }

      const normalized = normalizeProject(draft)
      setProjects((prev) => {
        const nextList =
          editorState.mode === 'edit'
            ? prev.map((item) => (item.id === targetId ? normalized : item))
            : [...prev, normalized]
        return sortProjects(nextList)
      })
      setEditorState({ mode: 'idle', editingId: null })
      setJustExported(false)
      setJustSaved(true)

      return {
        ok: true,
        project: normalized,
        warnings: getProjectWarnings(normalized),
      }
    },
    [editorState, projects],
  )

  const deleteProject = useCallback((projectId) => {
    setProjects((prev) => prev.filter((item) => item.id !== projectId))
    setEditorState((prev) =>
      prev.editingId === projectId ? { mode: 'idle', editingId: null } : prev,
    )
    setJustExported(false)
    setJustSaved(false)
  }, [])

  const moveProject = useCallback((index, direction) => {
    setProjects((prev) => reorderProjects(prev, index, direction))
    setJustExported(false)
    setJustSaved(false)
  }, [])

  const resetProjects = useCallback(() => {
    setProjects(bundledProjects)
    setLastExportedSnapshot(bundledSnapshot)
    setJustExported(false)
    setJustSaved(false)
    setEditorState({ mode: 'idle', editingId: null })
  }, [bundledProjects, bundledSnapshot])

  const exportProjects = useCallback(() => {
    downloadJsonFile('projects.json', currentSnapshot)
    setLastExportedSnapshot(currentSnapshot)
    setJustExported(true)
    setJustSaved(false)
  }, [currentSnapshot])

  return {
    projects,
    editorMode: editorState.mode,
    editingId: editorState.editingId,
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
  }
}
