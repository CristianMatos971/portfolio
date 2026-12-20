---
type: Agent configuration
title: "Issue tracker"
description: "Where issues, specs, and tickets live for the engineering skills."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# Issue tracker: GitHub

Issues for this repository live as GitHub issues when needed; specs are tracked files in `specs/` that issues link to. Use the `gh` CLI for GitHub operations.

## Conventions

- **Create an issue**: `gh issue create --title "..." --body "..."`.
- **Read an issue**: `gh issue view <number> --json number,title,body,labels,comments`.
- **List open issues**: `gh issue list --state open --json number,title,body,labels,comments`.
- **Comment / close**: `gh issue comment <number> --body "..."` and `gh issue close <number>`.

Verify the target repository (`gh repo view --json nameWithOwner`) before creating the first issue in a session.

## Pull requests as a triage surface

**PRs as a request surface: no.**

## When a skill says "publish to the issue tracker"

Specs always live as files in `specs/NNNN-slug.md` (`specs/README.md`) with `status: draft` until approved (`status: stable`). For solo work where GitHub issues are unnecessary, keep specs and plans in `specs/` and skip creating remote issues unless requested.
