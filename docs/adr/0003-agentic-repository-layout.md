---
type: Architecture Decision Record
title: "Tailored agentic repository layout with Node.js integrity checkers"
description: "Adopt AGENTS.md, OKF docs/, specs/, .agents/skills/, and zero-dependency Node.js checkers without Python or cross-harness mirrors."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# Tailored agentic repository layout with Node.js integrity checkers

We adopted the spec-driven repository structure from `agentic-repo-template` (`AGENTS.md`, `GLOSSARY.md`, OKF 0.2 `docs/`, `specs/`, `.agents/skills/`, and automated integrity/commit checks) to keep project knowledge versioned in Git. Because this repository is a JavaScript/Node.js frontend developed with Antigravity (`agy`), we omitted `CLAUDE.md`, `.claude/`, `.cursor/`, `.github/copilot-instructions.md`, and `Makefile`, and ported the checker and log scripts to zero-dependency Node.js modules under `tools/` wired to `npm run check`.

## Considered options

- **Copy the template verbatim (Python + `Makefile` + Claude/Cursor/Copilot routers)**: adds files for unused harnesses and requires Python knowledge to maintain the checkers.
- **No automated checks**: knowledge files (`docs/index.md`, frontmatter, specs, commit format) easily drift over time.

## Consequences

- Entire repository uses JavaScript/Node.js only, runnable via standard `npm` scripts and GitHub Actions.
- `tools/check-repo.js` validates skills, OKF frontmatter, indexes, `docs/log.md`, and approved specs without requiring unused cross-harness router files.
- Conventional Commits are enforced locally via `tools/hooks/commit-msg` and in CI via `.github/workflows/commits.yml`.
