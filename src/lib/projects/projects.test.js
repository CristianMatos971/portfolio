import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { createEmptyProject, rewriteProjectImagePaths, slugify } from './schema.js'
import {
  getVisibleProjects,
  normalizeProject,
  reorderProjects,
  serializeProjectsDocument,
  sortProjects,
} from './serialization.js'
import {
  getProjectWarnings,
  isValidHttpUrl,
  isValidProjectImagePath,
  isValidSlug,
  validateProject,
} from './validation.js'
import { getTechnologyLabel, isValidTechnologyId } from './technologies.js'

function makeValidProject(overrides = {}) {
  return {
    ...createEmptyProject(1),
    id: 'space-odyssey',
    title: { pt: 'Odisseia Espacial', en: 'Space Odyssey' },
    subtitle: { pt: 'Jogo arcade 2D', en: '2D arcade game' },
    description: {
      pt: '## Sobre\nUm jogo feito com carinho.',
      en: '## About\nA game crafted with care.',
    },
    category: 'game-dev',
    status: 'published',
    ...overrides,
  }
}

describe('projects schema helpers', () => {
  it('slugifies accented Portuguese titles into kebab-case', () => {
    assert.equal(slugify('Meu Portfólio & Automação 2026!'), 'meu-portfolio-automacao-2026')
    assert.equal(slugify('  ---Ação Rápida---  '), 'acao-rapida')
    assert.equal(slugify(''), '')
  })

  it('rewrites cover and gallery paths matching the previous project id', () => {
    const project = makeValidProject({
      id: 'new-slug',
      images: {
        cover: {
          src: '/projects/old-slug/cover.png',
          alt: { pt: 'Capa', en: 'Cover' },
        },
        gallery: [
          {
            src: '/projects/old-slug/screen-1.png',
            alt: { pt: 'Tela 1', en: 'Screen 1' },
          },
          {
            src: '/projects/shared/common.png',
            alt: { pt: 'Comum', en: 'Common' },
          },
        ],
      },
    })

    const { project: updated, rewrittenCount } = rewriteProjectImagePaths(project, 'old-slug', 'new-slug')

    assert.equal(rewrittenCount, 2)
    assert.equal(updated.images.cover.src, '/projects/new-slug/cover.png')
    assert.equal(updated.images.gallery[0].src, '/projects/new-slug/screen-1.png')
    assert.equal(updated.images.gallery[1].src, '/projects/shared/common.png')
  })
})

describe('projects validation and warnings', () => {
  it('validates slugs, local PNG paths, and external HTTP(S) URLs', () => {
    assert.equal(isValidSlug('my-project-2'), true)
    assert.equal(isValidSlug('My_Project'), false)
    assert.equal(isValidSlug('-leading'), false)

    assert.equal(isValidProjectImagePath('/projects/game/cover.png'), true)
    assert.equal(isValidProjectImagePath('/projects/game/sub/level-1.png'), true)
    assert.equal(isValidProjectImagePath('https://example.com/a.png'), false)
    assert.equal(isValidProjectImagePath('/projects/game/cover.jpg'), false)
    assert.equal(isValidProjectImagePath('/projects/../secret.png'), false)
    assert.equal(isValidProjectImagePath('/projects/.png'), false)

    assert.equal(isValidHttpUrl('https://github.com/user/repo'), true)
    assert.equal(isValidHttpUrl('http://localhost:5173'), true)
    assert.equal(isValidHttpUrl('javascript:alert(1)'), false)
    assert.equal(isValidHttpUrl('not-a-url'), false)
  })

  it('accepts a valid project with cover: null and optional fields empty', () => {
    const result = validateProject(makeValidProject())
    assert.equal(result.valid, true)
    assert.deepEqual(result.errors, {})
  })

  it('reports duplicate ids on create but allows keeping own id on edit', () => {
    const existing = [makeValidProject({ id: 'taken-id' })]
    const duplicate = validateProject(makeValidProject({ id: 'taken-id' }), existing, null)
    assert.equal(duplicate.valid, false)
    assert.equal(duplicate.errors.id, 'idDuplicate')

    const editingSelf = validateProject(makeValidProject({ id: 'taken-id' }), existing, 'taken-id')
    assert.equal(editingSelf.valid, true)
  })

  it('flags missing required pt fields, invalid image paths, and invalid links', () => {
    const broken = makeValidProject({
      id: 'Invalid Slug',
      title: { pt: '   ', en: 'Title' },
      subtitle: { pt: '', en: '' },
      description: { pt: '', en: '' },
      category: 'unknown',
      status: 'unknown',
      order: Number.NaN,
      technologies: ['react', 'Made Up Tech'],
      images: {
        cover: { src: '/images/wrong.jpg', alt: { pt: '', en: '' } },
        gallery: [{ src: 'external.png', alt: { pt: '', en: '' } }],
      },
      links: [{ label: { pt: '', en: 'Repo' }, url: 'ftp://files.local' }],
    })

    const { valid, errors } = validateProject(broken)
    assert.equal(valid, false)
    assert.equal(errors.id, 'idInvalid')
    assert.equal(errors['title.pt'], 'titlePtRequired')
    assert.equal(errors['subtitle.pt'], 'subtitlePtRequired')
    assert.equal(errors['description.pt'], 'descriptionPtRequired')
    assert.equal(errors.category, 'categoryInvalid')
    assert.equal(errors.status, 'statusInvalid')
    assert.equal(errors.order, 'orderInvalid')
    assert.equal(errors.technologies, 'technologyInvalid')
    assert.equal(errors['images.cover.src'], 'imagePathInvalid')
    assert.equal(errors['images.gallery.0.src'], 'imagePathInvalid')
    assert.equal(errors['links.0.label.pt'], 'linkLabelPtRequired')
    assert.equal(errors['links.0.url'], 'linkUrlInvalid')
  })

  it('validates canonical technology catalog ids and resolves labels', () => {
    assert.equal(isValidTechnologyId('react'), true)
    assert.equal(isValidTechnologyId('godot'), true)
    assert.equal(isValidTechnologyId('Godot 4'), false)
    assert.equal(getTechnologyLabel('tailwindcss'), 'Tailwind CSS')
    assert.equal(getTechnologyLabel('unknown-id'), 'unknown-id')
  })

  it('emits non-blocking warning only when a published project lacks English fields', () => {
    const publishedMissingEn = makeValidProject({
      status: 'published',
      description: { pt: 'Texto em PT', en: '' },
    })
    assert.deepEqual(getProjectWarnings(publishedMissingEn), ['missingEnglishTranslations'])

    const draftMissingEn = makeValidProject({
      status: 'draft',
      description: { pt: 'Texto em PT', en: '' },
    })
    assert.deepEqual(getProjectWarnings(draftMissingEn), [])
  })
})

describe('projects serialization and ordering', () => {
  it('normalizes blank covers to null and trims and deduplicates technologies', () => {
    const normalized = normalizeProject(
      makeValidProject({
        id: '  my-app  ',
        client: '  Acme  ',
        technologies: [' react ', '  ', 'vite', 'react'],
        images: {
          cover: { src: '  ', alt: { pt: ' ', en: '' } },
          gallery: [],
        },
      }),
    )

    assert.equal(normalized.id, 'my-app')
    assert.equal(normalized.client, 'Acme')
    assert.deepEqual(normalized.technologies, ['react', 'vite'])
    assert.equal(normalized.images.cover, null)
  })

  it('sorts by order ascending with id tie-breaking and reorders sequentially', () => {
    const items = [
      makeValidProject({ id: 'zeta', order: 2 }),
      makeValidProject({ id: 'alpha', order: 2 }),
      makeValidProject({ id: 'first', order: 1 }),
    ]

    const sorted = sortProjects(items)
    assert.deepEqual(
      sorted.map((p) => p.id),
      ['first', 'alpha', 'zeta'],
    )

    const moved = reorderProjects(sorted, 2, 'up')
    assert.deepEqual(
      moved.map((p) => [p.id, p.order]),
      [
        ['first', 1],
        ['zeta', 2],
        ['alpha', 3],
      ],
    )
  })

  it('serializes deterministically with schemaVersion 1, 2-space indent, and trailing newline', () => {
    const p2 = makeValidProject({ id: 'second', order: 2 })
    const p1 = makeValidProject({ id: 'first', order: 1 })
    const output = serializeProjectsDocument([p2, p1])

    assert.equal(output.endsWith('\n'), true)
    const parsed = JSON.parse(output)
    assert.equal(parsed.schemaVersion, 1)
    assert.deepEqual(
      parsed.projects.map((p) => p.id),
      ['first', 'second'],
    )
  })

  it('returns published and draft projects excluding archived, ordered strictly by order regardless of featured', () => {
    const doc = {
      schemaVersion: 1,
      projects: [
        makeValidProject({ id: 'archived-feat', status: 'archived', featured: true, order: 1 }),
        makeValidProject({ id: 'regular-1', status: 'published', featured: false, order: 1 }),
        makeValidProject({ id: 'draft-feat', status: 'draft', featured: true, order: 3 }),
        makeValidProject({ id: 'pub-feat', status: 'published', featured: true, order: 2 }),
        makeValidProject({ id: 'draft-regular', status: 'draft', featured: false, order: 2 }),
      ],
    }

    const visible = getVisibleProjects(doc)
    assert.deepEqual(
      visible.map((p) => p.id),
      ['regular-1', 'draft-regular', 'pub-feat', 'draft-feat'],
    )
  })
})
