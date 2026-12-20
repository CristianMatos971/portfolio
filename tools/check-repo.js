#!/usr/bin/env node
/**
 * Check that the repository knowledge layout, skills, and specs have not drifted.
 *
 * Usage: node tools/check-repo.js [ROOT]
 *
 * Checks:
 *  1. Every skill in .agents/skills/ has a SKILL.md with a matching kebab-case name and description.
 *  2. docs/ is a valid Open Knowledge Format (OKF 0.2) bundle: frontmatter with `type`, valid `status`,
 *     every page listed in its nearest index.md, valid local links in indexes, and newest-first docs/log.md.
 *  3. Every spec in specs/NNNN-*.md has a status, and approved (`stable`) specs have required sections
 *     in order, unique FR/SC numbers, and no open [NEEDS CLARIFICATION].
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', '.scratch', 'raw'])
const VALID_STATUSES = new Set(['draft', 'stable', 'deprecated'])
const SPEC_SECTIONS = [
  'Intent',
  'User scenarios',
  'Requirements',
  'Success criteria',
  'Out of scope',
]
const INDEX_ENTRY_RE = /^\* \[[^\]]+\]\(([^)]+)\) - \S/
const LOG_DAY_RE = /^## (\d{4}-\d{2}-\d{2})$/gm
const KEBAB_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
const SPEC_FILE_RE = /^\d{4}-.+\.md$/

export function parseFrontmatter(text) {
  const normalized = text.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { fields: {}, body: normalized }
  }

  const endIdx = normalized.indexOf('\n---\n', 4)
  if (endIdx === -1) {
    return { fields: {}, body: normalized }
  }

  const head = normalized.slice(4, endIdx)
  const body = normalized.slice(endIdx + 5)
  const fields = {}
  let currentKey = null

  for (const line of head.split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) {
      continue
    }
    if (line.startsWith('  - ') && currentKey) {
      if (!Array.isArray(fields[currentKey])) {
        fields[currentKey] = []
      }
      fields[currentKey].push(line.slice(4).trim().replace(/^["']|["']$/g, ''))
    } else {
      const colonIdx = line.indexOf(':')
      if (colonIdx === -1) continue
      const key = line.slice(0, colonIdx).trim()
      const rawValue = line.slice(colonIdx + 1).split(' #')[0].trim()
      currentKey = key
      fields[key] = rawValue ? rawValue.replace(/^["']|["']$/g, '') : []
    }
  }

  return { fields, body }
}

function walkFiles(dir, predicate, results = []) {
  if (!fs.existsSync(dir)) return results
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name),
  )

  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walkFiles(fullPath, predicate, results)
    } else if (entry.isFile() && predicate(entry.name, fullPath)) {
      results.push(fullPath)
    }
  }
  return results
}

function toPosix(p) {
  return p.split(path.sep).join('/')
}

export function check(rootDir) {
  const root = path.resolve(rootDir)
  const findings = []

  const rel = (target) => toPosix(path.relative(root, target))
  const fail = (target, msg) => findings.push(`${rel(target)}: ${msg}`)

  // 1. Skills
  const skillsDir = path.join(root, '.agents', 'skills')
  if (!fs.existsSync(skillsDir) || !fs.statSync(skillsDir).isDirectory()) {
    findings.push('.agents/skills: missing')
  } else {
    const folders = fs
      .readdirSync(skillsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .sort((a, b) => a.name.localeCompare(b.name))

    for (const dir of folders) {
      const folderPath = path.join(skillsDir, dir.name)
      const skillFile = path.join(folderPath, 'SKILL.md')
      if (!fs.existsSync(skillFile)) {
        fail(folderPath, 'no SKILL.md')
        continue
      }
      const { fields } = parseFrontmatter(fs.readFileSync(skillFile, 'utf8'))
      if (fields.name !== dir.name) {
        fail(
          skillFile,
          `name ${JSON.stringify(fields.name)} must equal folder name ${JSON.stringify(dir.name)}`,
        )
      }
      if (!KEBAB_RE.test(dir.name)) {
        fail(
          folderPath,
          'folder name must be lowercase letters, digits, and single hyphens',
        )
      }
      if (!String(fields.description ?? '').trim()) {
        fail(
          skillFile,
          'description is required so agents know when to load the skill',
        )
      }
    }
  }

  // 2. OKF 0.2 knowledge bundle
  const docsDir = path.join(root, 'docs')
  const rootIndex = path.join(docsDir, 'index.md')
  if (!fs.existsSync(rootIndex)) {
    findings.push('docs/index.md: missing; it is the map of the knowledge bundle')
  } else {
    const docPages = walkFiles(
      docsDir,
      (name) => name.endsWith('.md') && name !== 'index.md' && name !== 'log.md',
    )
    const specFiles = walkFiles(path.join(root, 'specs'), (name) =>
      name.endsWith('.md'),
    )
    const glossaryPath = path.join(root, 'GLOSSARY.md')
    const frontmatterTargets = [
      ...docPages,
      ...specFiles,
      ...(fs.existsSync(glossaryPath) ? [glossaryPath] : []),
    ]

    for (const page of frontmatterTargets) {
      const { fields } = parseFrontmatter(fs.readFileSync(page, 'utf8'))
      if (!String(fields.type ?? '').trim()) {
        fail(page, 'no OKF frontmatter with a `type`; see docs/guide.md')
      }
      if ('status' in fields && !VALID_STATUSES.has(fields.status)) {
        fail(
          page,
          `status ${JSON.stringify(fields.status)} must be one of draft, stable, deprecated`,
        )
      }
    }

    // Validate every index.md under docs/
    const indexes = walkFiles(docsDir, (name) => name === 'index.md')
    for (const indexFile of indexes) {
      const { fields, body } = parseFrontmatter(
        fs.readFileSync(indexFile, 'utf8'),
      )
      const isRootIndex = path.dirname(indexFile) === docsDir
      const allowedKeys = new Set(isRootIndex ? ['okf_version'] : [])
      const extraKeys = Object.keys(fields).filter((k) => !allowedKeys.has(k))
      if (extraKeys.length > 0) {
        fail(
          indexFile,
          `an index carries no frontmatter${isRootIndex ? ' except okf_version' : ''} (OKF 0.2)`,
        )
      }

      for (const line of body.split('\n')) {
        if (!line.trim() || line.startsWith('#')) continue
        const match = INDEX_ENTRY_RE.exec(line)
        if (!match) {
          fail(
            indexFile,
            `holds only headings and \`* [Title](path) - description\` entries, found: ${line.slice(0, 50)}`,
          )
        } else {
          const linkTarget = match[1]
          if (!linkTarget.includes('://')) {
            const cleanTarget = linkTarget.split('#')[0]
            const resolved = path.resolve(path.dirname(indexFile), cleanTarget)
            if (!fs.existsSync(resolved)) {
              fail(indexFile, `entry links to ${linkTarget}, which does not exist`)
            }
          }
        }
      }
    }

    // Every doc page must be listed in its nearest index.md
    for (const page of docPages) {
      let current = path.dirname(page)
      let nearestIndex = null
      while (current.startsWith(docsDir)) {
        const candidate = path.join(current, 'index.md')
        if (fs.existsSync(candidate)) {
          nearestIndex = candidate
          break
        }
        const parent = path.dirname(current)
        if (parent === current) break
        current = parent
      }
      if (nearestIndex) {
        const target = toPosix(path.relative(path.dirname(nearestIndex), page))
        const indexText = fs.readFileSync(nearestIndex, 'utf8')
        if (!indexText.includes(`](${target})`)) {
          fail(
            page,
            `not listed in ${rel(nearestIndex)}; add an entry so agents can discover it`,
          )
        }
      }
    }

    // Validate docs/log.md
    const logPath = path.join(docsDir, 'log.md')
    if (!fs.existsSync(logPath)) {
      findings.push('docs/log.md: missing')
    } else {
      const logText = fs.readFileSync(logPath, 'utf8').replace(/\r\n/g, '\n')
      const days = [...logText.matchAll(LOG_DAY_RE)].map((m) => m[1])
      if (days.length === 0) {
        fail(logPath, 'no `## YYYY-MM-DD` date headings')
      } else {
        const sortedDesc = [...days].sort((a, b) => b.localeCompare(a))
        const hasDupes = new Set(days).size !== days.length
        const outOfOrder = days.some((d, i) => d !== sortedDesc[i])
        if (hasDupes || outOfOrder) {
          fail(
            logPath,
            'date headings must be unique and newest first; add entries with `npm run log:add`',
          )
        }
      }
      const unlinked = logText
        .split('\n')
        .filter((l) => l.startsWith('* ') && !l.includes(']('))
      if (unlinked.length > 0) {
        fail(
          logPath,
          `${unlinked.length} log entries link no page, first: ${unlinked[0].slice(0, 60)}`,
        )
      }
    }
  }

  // 3. Specs
  const specsDir = path.join(root, 'specs')
  const featureSpecs = walkFiles(
    specsDir,
    (name) => SPEC_FILE_RE.test(name) && !name.endsWith('.plan.md'),
  )
  for (const spec of featureSpecs) {
    const { fields, body } = parseFrontmatter(fs.readFileSync(spec, 'utf8'))
    if (!('status' in fields)) {
      fail(spec, 'no status; a spec is `draft` until approved, then `stable`')
      continue
    }
    if (fields.status !== 'stable') continue

    const headings = [...body.matchAll(/^## (.+?)\s*$/gm)].map((m) => m[1])
    for (const section of SPEC_SECTIONS) {
      if (!headings.includes(section)) {
        fail(spec, `missing section \`## ${section}\` (specs/README.md)`)
      }
    }
    const present = headings.filter((h) => SPEC_SECTIONS.includes(h))
    const expectedOrder = SPEC_SECTIONS.filter((s) => present.includes(s))
    if (present.some((h, i) => h !== expectedOrder[i])) {
      fail(spec, `sections out of order; expected ${SPEC_SECTIONS.join(', ')}`)
    }

    for (const prefix of ['FR', 'SC']) {
      const re = new RegExp(`^\\s*[-*] (${prefix}-\\d{3}):`, 'gm')
      const ids = [...body.matchAll(re)].map((m) => m[1])
      const counts = new Map()
      for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1)
      const dupes = [...counts.entries()]
        .filter(([, count]) => count > 1)
        .map(([id]) => id)
        .sort()
      if (dupes.length > 0) {
        fail(
          spec,
          `duplicated ${prefix} numbers ${dupes.join(', ')}; number them uniquely`,
        )
      }
    }

    if (body.includes('[NEEDS CLARIFICATION')) {
      fail(
        spec,
        'an approved spec has an open [NEEDS CLARIFICATION]; resolve it or set status: draft',
      )
    }
  }

  return findings
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))

if (isDirectRun) {
  const defaultRoot = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '..',
  )
  const targetRoot = process.argv[2] ? path.resolve(process.argv[2]) : defaultRoot
  const findings = check(targetRoot)
  if (findings.length > 0) {
    console.error(`repository drift, ${findings.length} findings:`)
    for (const f of findings) {
      console.error(`  - ${f}`)
    }
    process.exit(1)
  }
  console.log('repository consistent')
}
