import { PROJECT_CATEGORIES, PROJECTS_SCHEMA_VERSION, PROJECT_STATUSES } from './schema.js'
import { isBlankCover } from './validation.js'

export function normalizeLocalizedText(value) {
  return {
    pt: String(value?.pt ?? '').trim(),
    en: String(value?.en ?? '').trim(),
  }
}

export function normalizeProject(project) {
  const cover = isBlankCover(project?.images?.cover)
    ? null
    : {
        src: String(project.images.cover.src ?? '').trim(),
        alt: normalizeLocalizedText(project.images.cover.alt),
      }

  const gallery = Array.isArray(project?.images?.gallery)
    ? project.images.gallery.map((item) => ({
        src: String(item?.src ?? '').trim(),
        alt: normalizeLocalizedText(item?.alt),
      }))
    : []

  const links = Array.isArray(project?.links)
    ? project.links.map((item) => ({
        label: normalizeLocalizedText(item?.label),
        url: String(item?.url ?? '').trim(),
      }))
    : []

  const rawTechnologies = Array.isArray(project?.technologies)
    ? project.technologies.map((tech) => String(tech ?? '').trim()).filter((tech) => tech.length > 0)
    : []
  const technologies = [...new Set(rawTechnologies)]

  const numericOrder = Number(project?.order)

  return {
    id: String(project?.id ?? '').trim(),
    title: normalizeLocalizedText(project?.title),
    subtitle: normalizeLocalizedText(project?.subtitle),
    description: normalizeLocalizedText(project?.description),
    category: PROJECT_CATEGORIES.includes(project?.category) ? project.category : PROJECT_CATEGORIES[0],
    client: String(project?.client ?? '').trim(),
    status: PROJECT_STATUSES.includes(project?.status) ? project.status : PROJECT_STATUSES[0],
    technologies,
    images: {
      cover,
      gallery,
    },
    links,
    featured: Boolean(project?.featured),
    order: Number.isFinite(numericOrder) ? numericOrder : 1,
  }
}

export function sortProjects(projects) {
  return [...projects].sort((a, b) => {
    const orderDiff = a.order - b.order
    if (orderDiff !== 0) return orderDiff
    return a.id.localeCompare(b.id)
  })
}

export function reorderProjects(projects, fromIndex, direction) {
  const sorted = sortProjects(projects)
  const targetIndex = direction === 'up' ? fromIndex - 1 : fromIndex + 1
  if (fromIndex < 0 || fromIndex >= sorted.length || targetIndex < 0 || targetIndex >= sorted.length) {
    return sorted
  }

  const swapped = [...sorted]
  const temp = swapped[fromIndex]
  swapped[fromIndex] = swapped[targetIndex]
  swapped[targetIndex] = temp

  return swapped.map((item, idx) => ({ ...item, order: idx + 1 }))
}

export function parseInitialProjects(documentData) {
  const list = Array.isArray(documentData?.projects) ? documentData.projects : []
  return sortProjects(list.map((project) => normalizeProject(project)))
}

export function getVisibleProjects(documentData) {
  return parseInitialProjects(documentData)
    .filter((project) => project.status !== 'archived')
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1
      if (a.order !== b.order) return a.order - b.order
      return a.id.localeCompare(b.id)
    })
}

export function serializeProjectsDocument(projects) {
  const normalized = sortProjects(projects.map((project) => normalizeProject(project)))
  return `${JSON.stringify(
    {
      schemaVersion: PROJECTS_SCHEMA_VERSION,
      projects: normalized,
    },
    null,
    2,
  )}\n`
}
