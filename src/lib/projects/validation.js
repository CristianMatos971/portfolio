import { PROJECT_CATEGORIES, PROJECT_STATUSES } from './schema.js'
import { isValidTechnologyId } from './technologies.js'

const KEBAB_SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
const PATH_SEGMENT_RE = /^[A-Za-z0-9._-]+$/

export function isValidSlug(value) {
  return typeof value === 'string' && KEBAB_SLUG_RE.test(value.trim())
}

export function isValidProjectImagePath(value) {
  if (typeof value !== 'string') return false
  const trimmed = value.trim()
  if (!trimmed.startsWith('/projects/') || !trimmed.endsWith('.png')) {
    return false
  }

  const segments = trimmed.split('/').slice(2)
  if (segments.length === 0) return false

  const fileName = segments[segments.length - 1]
  if (fileName.length <= 4) return false

  return segments.every(
    (segment) =>
      segment.length > 0 &&
      segment !== '.' &&
      segment !== '..' &&
      PATH_SEGMENT_RE.test(segment),
  )
}

export function isValidHttpUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false
  try {
    const parsed = new URL(value.trim())
    return (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      Boolean(parsed.hostname)
    )
  } catch {
    return false
  }
}

export function isBlankCover(cover) {
  if (cover === null || cover === undefined) return true
  const hasSrc = Boolean(String(cover.src ?? '').trim())
  const hasAltPt = Boolean(String(cover.alt?.pt ?? '').trim())
  const hasAltEn = Boolean(String(cover.alt?.en ?? '').trim())
  return !hasSrc && !hasAltPt && !hasAltEn
}

export function validateProject(
  project,
  existingProjects = [],
  editingId = null,
) {
  const errors = {}
  const trimmedId = String(project?.id ?? '').trim()

  if (!trimmedId) {
    errors.id = 'idRequired'
  } else if (!isValidSlug(trimmedId)) {
    errors.id = 'idInvalid'
  } else {
    const isDuplicate = existingProjects.some(
      (item) => item.id === trimmedId && item.id !== editingId,
    )
    if (isDuplicate) {
      errors.id = 'idDuplicate'
    }
  }

  if (!String(project?.title?.pt ?? '').trim()) {
    errors['title.pt'] = 'titlePtRequired'
  }
  if (!String(project?.subtitle?.pt ?? '').trim()) {
    errors['subtitle.pt'] = 'subtitlePtRequired'
  }
  if (!String(project?.description?.pt ?? '').trim()) {
    errors['description.pt'] = 'descriptionPtRequired'
  }

  if (!PROJECT_CATEGORIES.includes(project?.category)) {
    errors.category = 'categoryInvalid'
  }
  if (!PROJECT_STATUSES.includes(project?.status)) {
    errors.status = 'statusInvalid'
  }

  const orderValue = Number(project?.order)
  if (
    project?.order === '' ||
    project?.order === null ||
    project?.order === undefined ||
    !Number.isFinite(orderValue)
  ) {
    errors.order = 'orderInvalid'
  }

  const cover = project?.images?.cover
  if (!isBlankCover(cover)) {
    const coverSrc = String(cover?.src ?? '').trim()
    if (!coverSrc) {
      errors['images.cover.src'] = 'coverSrcRequired'
    } else if (!isValidProjectImagePath(coverSrc)) {
      errors['images.cover.src'] = 'imagePathInvalid'
    }
  }

  const gallery = Array.isArray(project?.images?.gallery)
    ? project.images.gallery
    : []
  gallery.forEach((item, index) => {
    const src = String(item?.src ?? '').trim()
    if (!src || !isValidProjectImagePath(src)) {
      errors[`images.gallery.${index}.src`] = 'imagePathInvalid'
    }
  })

  const technologies = Array.isArray(project?.technologies)
    ? project.technologies
    : []
  if (technologies.some((tech) => !isValidTechnologyId(tech))) {
    errors.technologies = 'technologyInvalid'
  }

  const links = Array.isArray(project?.links) ? project.links : []
  links.forEach((item, index) => {
    if (!String(item?.label?.pt ?? '').trim()) {
      errors[`links.${index}.label.pt`] = 'linkLabelPtRequired'
    }
    if (!isValidHttpUrl(item?.url)) {
      errors[`links.${index}.url`] = 'linkUrlInvalid'
    }
  })

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

export function getMissingLocaleFields(project, locale) {
  const missing = []
  if (!String(project?.title?.[locale] ?? '').trim()) {
    missing.push('title')
  }
  if (!String(project?.subtitle?.[locale] ?? '').trim()) {
    missing.push('subtitle')
  }
  if (!String(project?.description?.[locale] ?? '').trim()) {
    missing.push('description')
  }

  const cover = project?.images?.cover
  if (
    !isBlankCover(cover) &&
    locale === 'en' &&
    String(cover?.alt?.pt ?? '').trim() &&
    !String(cover?.alt?.en ?? '').trim()
  ) {
    missing.push('images.cover.alt')
  }

  const gallery = Array.isArray(project?.images?.gallery)
    ? project.images.gallery
    : []
  gallery.forEach((item, index) => {
    if (
      locale === 'en' &&
      String(item?.alt?.pt ?? '').trim() &&
      !String(item?.alt?.en ?? '').trim()
    ) {
      missing.push(`images.gallery.${index}.alt`)
    }
  })

  const technologies = Array.isArray(project?.technologies)
    ? project.technologies
    : []
  if (technologies.some((tech) => !isValidTechnologyId(tech))) {
    errors.technologies = 'technologyInvalid'
  }

  const links = Array.isArray(project?.links) ? project.links : []
  links.forEach((item, index) => {
    if (!String(item?.label?.[locale] ?? '').trim()) {
      missing.push(`links.${index}.label`)
    }
  })

  return missing
}

export function getProjectWarnings(project) {
  const warnings = []
  if (
    project?.status === 'published' &&
    getMissingLocaleFields(project, 'en').length > 0
  ) {
    warnings.push('missingEnglishTranslations')
  }
  return warnings
}
