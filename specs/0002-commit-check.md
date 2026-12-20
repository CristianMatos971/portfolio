---
type: Specification
title: "Spec 0002: commit message check"
description: "What the commit checker must accept and reject so Git history follows Conventional Commits."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:35:00-04:00 }
status: stable
---
# Spec 0002: commit message check

## Intent

Commit messages and pull request titles follow Conventional Commits 1.0.0 so project history stays readable. A committer learns immediately when making a local commit, and CI verifies pull request titles and commits before merge, without needing external packages beyond Node.js and Git.

## User scenarios

### Messages are checked one at a time (P1)

- Given `feat(theme): soften light mode canvas`, when it is checked, then it passes.
- Given a message without a valid Conventional Commits header, when it is checked, then it is reported with the expected format.
- Given a type outside the allowed list, when it is checked, then it is reported with the allowed types.
- Given a description ending in a period, when it is checked, then it is reported.
- Given a header longer than 72 characters, when it is checked, then it is reported.
- Given a body following the header without a blank line, when it is checked, then it is reported.

### Work in progress is handled (P2)

- Given a `fixup!`, `squash!`, or `amend!` commit, when checked by the local commit hook (`--file`), then it passes; when checked across a branch range, then it is reported so it gets squashed before merge.

### A branch is checked as a whole (P1)

- Given a branch containing valid commits, a non-conforming commit, and a merge commit, when the branch is checked against the base branch, then merge commits are skipped and only the non-conforming commit is reported.

## Requirements

The key words MUST, SHOULD, and MAY are to be interpreted as described in RFC 2119 and RFC 8174.

- FR-001: The check MUST accept headers of the form `<type>[(scope)][!]: <description>` using the types listed in `AGENTS.md`.
- FR-002: The check MUST report a missing or unknown type, a trailing period, a header over 72 characters, and a body without a blank line after the header.
- FR-003: The check MUST support checking a single title (`--title`), a commit message file (`--file`), and a Git revision range.
- FR-004: A range check MUST skip merge commits and MUST report `fixup!`, `squash!`, and `amend!` commits; a message-file check MUST accept them.
- FR-005: When invoked without an explicit range, the check MUST compare against the remote's default branch (`origin/HEAD`, falling back to `origin/main`).
- FR-006: Each finding SHOULD identify the offending commit and explain what to fix.
- FR-007: The check MUST NOT require dependencies beyond the Node.js runtime and Git.

## Success criteria

- SC-001: Automated tests cover valid headers, invalid types, length limits, trailing periods, body spacing, and `fixup!` handling.
- SC-002: A pull request with a non-conforming title or commit fails the `commits` CI workflow.

## Out of scope

Enforcing imperative mood or lowercase prose via NLP (left to human review to avoid false positives), footer parsing, and automated changelog generation.

## Decisions

- [ADR 0003](../docs/adr/0003-agentic-repository-layout.md)
