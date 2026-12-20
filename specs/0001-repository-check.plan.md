---
type: Plan
title: "Plan 0001: repository consistency check"
description: "How the repository consistency checker in Spec 0001 is built and tested in Node.js."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:35:00-04:00 }
status: stable
---
# Plan 0001: repository consistency check

## Shape

- One ESM script, `tools/check-repo.js`, using only Node.js built-in modules (`node:fs`, `node:path`, `node:url`) to satisfy FR-010.
- Exports `check(rootDir)` returning an array of finding strings, and prints them with exit code `1` when invoked directly via CLI (FR-001, FR-002, FR-003).
- Frontmatter is parsed with a small zero-dependency `parseFrontmatter(text)` helper supporting the OKF YAML subset (scalars, flow maps, dash lists).
- Wired into `package.json` as `npm run check:repo` and executed as part of `npm run check` and `.github/workflows/check.yml`.

## Test seams

- Unit tests live in `tools/tests/check-repo.test.js` using Node's built-in `node:test` and `node:assert/strict` (`npm run test:tools`).
- Each test constructs an isolated minimal repository in `os.tmpdir()`, mutates a single convention, and asserts on the output of `check(dir)`.
