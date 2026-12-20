import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, it } from 'node:test'
import { check } from '../check-repo.js'

function makeMinimalRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-check-repo-'))
  fs.mkdirSync(path.join(dir, '.agents', 'skills', 'demo'), { recursive: true })
  fs.writeFileSync(
    path.join(dir, '.agents', 'skills', 'demo', 'SKILL.md'),
    '---\nname: demo\ndescription: Demo skill.\n---\n# Demo\n',
  )
  fs.mkdirSync(path.join(dir, 'docs'), { recursive: true })
  fs.writeFileSync(
    path.join(dir, 'docs', 'index.md'),
    '---\nokf_version: "0.2"\n---\n# Docs\n\n* [Guide](guide.md) - guide\n',
  )
  fs.writeFileSync(
    path.join(dir, 'docs', 'guide.md'),
    '---\ntype: Guide\nstatus: stable\n---\n# Guide\n',
  )
  fs.writeFileSync(
    path.join(dir, 'docs', 'log.md'),
    '# Log\n\n## 2026-12-20\n\n* **Init**: created [guide](guide.md).\n',
  )
  return dir
}

describe('check-repo', () => {
  it('passes on a minimal valid repository', () => {
    const dir = makeMinimalRepo()
    assert.deepEqual(check(dir), [])
  })

  it('flags a doc page missing from docs/index.md', () => {
    const dir = makeMinimalRepo()
    fs.writeFileSync(
      path.join(dir, 'docs', 'orphan.md'),
      '---\ntype: Guide\nstatus: draft\n---\n# Orphan\n',
    )
    const findings = check(dir)
    assert.equal(findings.length, 1)
    assert.match(findings[0], /docs\/orphan\.md: not listed in docs\/index\.md/)
  })

  it('flags an approved spec missing required sections or with open clarifications', () => {
    const dir = makeMinimalRepo()
    fs.mkdirSync(path.join(dir, 'specs'), { recursive: true })
    fs.writeFileSync(
      path.join(dir, 'specs', '0001-demo.md'),
      [
        '---',
        'type: Specification',
        'status: stable',
        '---',
        '# Demo',
        '',
        '## Intent',
        'Text with [NEEDS CLARIFICATION: details].',
      ].join('\n'),
    )
    const findings = check(dir)
    assert.ok(findings.some((f) => f.includes('missing section `## Requirements`')))
    assert.ok(findings.some((f) => f.includes('[NEEDS CLARIFICATION]')))
  })

  it('flags a skill whose name does not match its folder', () => {
    const dir = makeMinimalRepo()
    fs.writeFileSync(
      path.join(dir, '.agents', 'skills', 'demo', 'SKILL.md'),
      '---\nname: wrong-name\ndescription: Demo skill.\n---\n# Demo\n',
    )
    const findings = check(dir)
    assert.equal(findings.length, 1)
    assert.match(findings[0], /must equal folder name/)
  })
})
