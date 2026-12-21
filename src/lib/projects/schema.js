export const PROJECTS_SCHEMA_VERSION = 1

export const PROJECT_CATEGORIES = Object.freeze([
  'web',
  'mobile',
  'fullstack',
  'backend',
  'tooling',
  'design',
  'game-dev',
])

export const PROJECT_STATUSES = Object.freeze([
  'draft',
  'published',
  'archived',
])

export function createEmptyLocalizedText() {
  return { pt: '', en: '' }
}

export function createEmptyImage(src = '') {
  return {
    src,
    alt: createEmptyLocalizedText(),
  }
}

export function createEmptyLink() {
  return {
    label: createEmptyLocalizedText(),
    url: '',
  }
}

export function createEmptyProject(nextOrder = 1) {
  return {
    id: '',
    title: createEmptyLocalizedText(),
    subtitle: createEmptyLocalizedText(),
    description: createEmptyLocalizedText(),
    category: PROJECT_CATEGORIES[0],
    client: '',
    status: PROJECT_STATUSES[0],
    technologies: [],
    images: {
      cover: null,
      gallery: [],
    },
    links: [],
    featured: false,
    order: nextOrder,
  }
}

export function cloneProject(project) {
  return {
    id: project.id ?? '',
    title: { pt: project.title?.pt ?? '', en: project.title?.en ?? '' },
    subtitle: {
      pt: project.subtitle?.pt ?? '',
      en: project.subtitle?.en ?? '',
    },
    description: {
      pt: project.description?.pt ?? '',
      en: project.description?.en ?? '',
    },
    category: project.category ?? PROJECT_CATEGORIES[0],
    client: project.client ?? '',
    status: project.status ?? PROJECT_STATUSES[0],
    technologies: Array.isArray(project.technologies)
      ? [...project.technologies]
      : [],
    images: {
      cover: project.images?.cover
        ? {
            src: project.images.cover.src ?? '',
            alt: {
              pt: project.images.cover.alt?.pt ?? '',
              en: project.images.cover.alt?.en ?? '',
            },
          }
        : null,
      gallery: Array.isArray(project.images?.gallery)
        ? project.images.gallery.map((img) => ({
            src: img?.src ?? '',
            alt: { pt: img?.alt?.pt ?? '', en: img?.alt?.en ?? '' },
          }))
        : [],
    },
    links: Array.isArray(project.links)
      ? project.links.map((link) => ({
          label: { pt: link?.label?.pt ?? '', en: link?.label?.en ?? '' },
          url: link?.url ?? '',
        }))
      : [],
    featured: Boolean(project.featured),
    order:
      typeof project.order === 'number' && Number.isFinite(project.order)
        ? project.order
        : 1,
  }
}

export function slugify(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getDefaultCoverPath(id) {
  const cleanId = slugify(id) || 'my-project'
  return `/projects/${cleanId}/cover.png`
}

export function getDefaultGalleryPath(id, index = 0) {
  const cleanId = slugify(id) || 'my-project'
  return `/projects/${cleanId}/gallery-${index + 1}.png`
}

export function rewriteProjectImagePaths(project, previousId, nextId) {
  const oldClean = String(previousId ?? '').trim()
  const newClean = String(nextId ?? '').trim()
  if (!oldClean || !newClean || oldClean === newClean) {
    return { project, rewrittenCount: 0 }
  }

  const oldPrefix = `/projects/${oldClean}/`
  const newPrefix = `/projects/${newClean}/`
  let rewrittenCount = 0

  const rewriteSrc = (src) => {
    if (typeof src === 'string' && src.startsWith(oldPrefix)) {
      rewrittenCount += 1
      return `${newPrefix}${src.slice(oldPrefix.length)}`
    }
    return src
  }

  const nextCover = project.images?.cover
    ? {
        ...project.images.cover,
        src: rewriteSrc(project.images.cover.src),
      }
    : null

  const nextGallery = Array.isArray(project.images?.gallery)
    ? project.images.gallery.map((item) => ({
        ...item,
        src: rewriteSrc(item.src),
      }))
    : []

  if (rewrittenCount === 0) {
    return { project, rewrittenCount: 0 }
  }

  return {
    project: {
      ...project,
      images: {
        ...project.images,
        cover: nextCover,
        gallery: nextGallery,
      },
    },
    rewrittenCount,
  }
}
