#!/usr/bin/env node
/**
 * Check commit messages and pull request titles against Conventional Commits 1.0.0.
 *
 * Usage:
 *   node tools/check-commits.js [RANGE]        every commit in RANGE (default <origin default>..HEAD)
 *   node tools/check-commits.js --title TEXT   one pull request title
 *   node tools/check-commits.js --file PATH    one commit message file (used by Git commit-msg hook)
 */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const TYPES = new Set([
  'feat',
  'fix',
  'docs',
  'style',
  'refactor',
  'perf',
  'test',
  'build',
  'ci',
  'chore',
  'revert',
])
const HEADER_RE =
  /^(?<type>[A-Za-z]+)(?:\((?<scope>[^()\s]+)\))?(?<bang>!)?: (?<description>\S.*)$/
const MAX_HEADER = 72
const FIXUP_PREFIXES = ['fixup! ', 'squash! ', 'amend! ']

export function problems(message, { allowFixup = false } = {}) {
  const lines = message
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter((l) => !l.startsWith('#'))
  const headerIdx = lines.findIndex((l) => l.trim().length > 0)
  const header = headerIdx === -1 ? '' : lines[headerIdx].trimEnd()

  if (FIXUP_PREFIXES.some((p) => header.startsWith(p))) {
    return allowFixup
      ? []
      : [`${JSON.stringify(header)}: squash fixup commits before merging`]
  }

  const match = HEADER_RE.exec(header)
  if (!match?.groups) {
    return [
      `${JSON.stringify(header)}: expected \`<type>[(scope)][!]: <description>\`, e.g. \`feat(projects): add filter\``,
    ]
  }

  const found = []
  const { type, description } = match.groups
  if (!TYPES.has(type)) {
    found.push(
      `${JSON.stringify(header)}: unknown type ${JSON.stringify(type)}; use one of ${[...TYPES].join(', ')}`,
    )
  }
  if (description.endsWith('.')) {
    found.push(
      `${JSON.stringify(header)}: no trailing period in the description`,
    )
  }
  if (header.length > MAX_HEADER) {
    found.push(
      `${JSON.stringify(header)}: header is ${header.length} characters; keep it within ${MAX_HEADER}`,
    )
  }

  const body = headerIdx === -1 ? [] : lines.slice(headerIdx + 1)
  if (body.length > 0 && body[0].trim().length > 0) {
    found.push(
      `${JSON.stringify(header)}: leave a blank line between header and body`,
    )
  }

  return found
}

function defaultBase() {
  try {
    const out = execFileSync(
      'git',
      ['symbolic-ref', '--quiet', '--short', 'refs/remotes/origin/HEAD'],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    ).trim()
    return out || 'origin/main'
  } catch {
    return 'origin/main'
  }
}

function readCommits(revRange) {
  const out = execFileSync(
    'git',
    ['log', '--no-merges', '--reverse', '--format=%h%x00%B%x01', revRange],
    { encoding: 'utf8' },
  )
  return out
    .split('\x01')
    .filter((entry) => entry.trim().length > 0)
    .map((entry) => {
      const cleaned = entry.replace(/^\n+|\n+$/g, '')
      const nul = cleaned.indexOf('\x00')
      return [cleaned.slice(0, nul), cleaned.slice(nul + 1)]
    })
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))

if (isDirectRun) {
  const args = process.argv.slice(2)
  let found = []

  if (args[0] === '--title' && args.length === 2) {
    found = problems(args[1])
  } else if (args[0] === '--file' && args.length === 2) {
    found = problems(fs.readFileSync(args[1], 'utf8'), { allowFixup: true })
  } else if (args.length <= 1 && !(args[0] && args[0].startsWith('-'))) {
    const range = args[0] ?? `${defaultBase()}..HEAD`
    try {
      for (const [sha, message] of readCommits(range)) {
        for (const p of problems(message)) {
          found.push(`${sha} ${p}`)
        }
      }
    } catch (err) {
      console.error(err.stderr?.toString().trim() || err.message)
      process.exit(2)
    }
  } else {
    console.error(
      'Usage: node tools/check-commits.js [--title TEXT | --file PATH | RANGE]',
    )
    process.exit(2)
  }

  if (found.length > 0) {
    for (const f of found) console.error(`  - ${f}`)
    console.error(
      'not Conventional Commits; see `Commits and pull requests` in AGENTS.md',
    )
    process.exit(1)
  }
}
