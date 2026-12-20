#!/usr/bin/env node
/**
 * Add one entry to docs/log.md, newest day and newest entry first (OKF 0.2).
 *
 * Usage: node tools/log-add.js [--log PATH] "**Update**: what changed and why, with a [link](page.md)"
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export function addLogEntry(logPath, entry, day) {
  const today = day ?? new Date().toISOString().slice(0, 10)
  const bullet = entry.trim().startsWith('* ')
    ? entry.trim()
    : `* ${entry.trim()}`
  const lines = fs
    .readFileSync(logPath, 'utf8')
    .replace(/\r\n/g, '\n')
    .split('\n')

  const firstDayIdx = lines.findIndex((l) => /^## \d{4}-\d{2}-\d{2}$/.test(l))
  if (firstDayIdx !== -1 && lines[firstDayIdx] === `## ${today}`) {
    let insertAt = firstDayIdx + 1
    while (insertAt < lines.length && lines[insertAt].trim() === '') {
      insertAt += 1
    }
    lines.splice(insertAt, 0, bullet)
  } else {
    const insertAt = firstDayIdx !== -1 ? firstDayIdx : lines.length
    lines.splice(insertAt, 0, `## ${today}`, '', bullet, '')
  }

  fs.writeFileSync(
    logPath,
    `${lines.join('\n').replace(/\n+$/, '')}\n`,
    'utf8',
  )
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))

if (isDirectRun) {
  let args = process.argv.slice(2)
  let logPath = path.resolve('docs/log.md')
  if (args[0] === '--log' && args.length >= 2) {
    logPath = path.resolve(args[1])
    args = args.slice(2)
  }
  if (args.length !== 1) {
    console.error(
      'Usage: node tools/log-add.js [--log PATH] "**Update**: what and why, with a [link](page.md)"',
    )
    process.exit(1)
  }
  addLogEntry(logPath, args[0])
}
