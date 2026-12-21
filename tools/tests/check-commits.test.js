import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { problems } from '../check-commits.js'

describe('check-commits', () => {
  it('accepts valid Conventional Commits headers', () => {
    assert.deepEqual(problems('feat(theme): soften light mode canvas'), [])
    assert.deepEqual(problems('fix!: change default locale handling'), [])
    assert.deepEqual(
      problems('docs: add architecture guide\n\nExplain semantic tokens.'),
      [],
    )
  })

  it('rejects unknown types, trailing periods, and missing blank line before body', () => {
    assert.ok(problems('update: tweak styles').length > 0)
    assert.ok(problems('feat: add hero section.').length > 0)
    assert.ok(problems('feat: add hero\nbody without blank line').length > 0)
  })

  it('rejects headers longer than 100 characters', () => {
    const okHeader = `feat(portfolio): ${'a'.repeat(83)}`
    assert.deepEqual(problems(okHeader), [])

    const longHeader = `feat(portfolio): ${'a'.repeat(85)}`
    const found = problems(longHeader)
    assert.equal(found.length, 1)
    assert.match(found[0], /keep it within 100/)
  })

  it('handles fixup commits according to allowFixup', () => {
    assert.deepEqual(problems('fixup! feat: add nav', { allowFixup: true }), [])
    assert.equal(problems('fixup! feat: add nav', { allowFixup: false }).length, 1)
  })
})
