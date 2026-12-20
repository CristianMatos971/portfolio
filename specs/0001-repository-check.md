---
type: Specification
title: "Spec 0001: repository consistency check"
description: "What the repository checker must detect so that docs, skills, and specs cannot drift unnoticed."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:35:00-04:00 }
status: stable
---
# Spec 0001: repository consistency check

This spec describes the repository checker (`tools/check-repo.js`) and serves as a worked example of the specification format defined in [specs/README.md](README.md).

## Intent

The repository's knowledge Bundle, skills, and Specs are only useful while they stay consistent. A maintainer runs one command (`npm run check`) and sees every place where the layout has drifted, so drift is caught immediately instead of silently misleading an agent later.

## User scenarios

### A consistent repository passes (P1)

- Given a repository in which every convention holds, when the check runs, then it reports that the repository is consistent and exits with success.
- Given a repository with multiple kinds of drift, when the check runs, then it reports all of them in a single run.
- Given a Markdown file without frontmatter inside a `raw`, `.scratch`, `dist`, or `node_modules` folder, when the check runs, then it is ignored.

### Skill drift is reported (P1)

- Given a skill folder without a `SKILL.md` file, when the check runs, then it names that folder and fails.
- Given a skill whose frontmatter `name` differs from its kebab-case folder name, when the check runs, then it names that skill and fails.
- Given a skill with a missing or empty `description`, when the check runs, then it names that skill and fails.

### Bundle drift is reported (P1)

- Given a page under `docs/` that is not listed in its nearest `index.md`, when the check runs, then it names the page and fails.
- Given a page in `docs/`, `specs/`, or `GLOSSARY.md` without a frontmatter `type`, when the check runs, then it names the file and fails.
- Given a page whose `status` is not `draft`, `stable`, or `deprecated`, when the check runs, then it names the file and the invalid value and fails.
- Given an `index.md` containing a line that is neither a heading nor a `* [Title](path) - description` entry, or whose local link does not exist, when the check runs, then it names the index and fails.
- Given a `docs/log.md` whose date headings are duplicated or not ordered newest first, or containing an entry with no page link, when the check runs, then it names the log and fails.

### Spec drift is reported (P2)

- Given a Spec without a `status`, when the check runs, then it names the Spec and fails.
- Given an approved (`stable`) Spec missing a required section or with sections out of order, when the check runs, then it names the Spec and fails.
- Given an approved (`stable`) Spec with duplicated `FR-NNN` or `SC-NNN` numbers, when the check runs, then it names the Spec and the duplicate number and fails.
- Given an approved (`stable`) Spec containing an open clarification marker, when the check runs, then it names the Spec and fails.
- Given a `draft` Spec containing an open clarification marker, when the check runs, then it does not fail on it.

## Requirements

The key words MUST, SHOULD, and MAY are to be interpreted as described in RFC 2119 and RFC 8174.

- FR-001: The check MUST report every finding of a run, not only the first.
- FR-002: The check MUST exit with non-zero status when any finding exists and zero when none exists.
- FR-003: Each finding MUST name the file it concerns and SHOULD explain how to fix it.
- FR-004: The check MUST verify that every skill under `.agents/skills/` has a `SKILL.md` with a non-empty `description` and a `name` equal to its kebab-case folder name.
- FR-005: The check MUST verify that every page in the Bundle, `GLOSSARY.md`, and every file in `specs/` carry frontmatter with a `type` and, when set, a valid OKF `status` (`draft`, `stable`, or `deprecated`).
- FR-006: The check MUST verify that every page under `docs/` (except `index.md` and `log.md`) is listed in its nearest `index.md`, and that every `index.md` holds only headings and valid local entries.
- FR-007: The check MUST verify that `docs/log.md` has unique `## YYYY-MM-DD` headings ordered newest first and that every entry links a page.
- FR-008: The check MUST verify that every Spec has a `status`, and that every `stable` Spec has the required sections in order, unique `FR` and `SC` numbers, and no open clarification.
- FR-009: The check MUST skip `.git`, `node_modules`, `dist`, `.scratch`, and `raw` directories at any depth.
- FR-010: The check MUST NOT require external third-party packages beyond the Node.js standard library.

## Success criteria

- SC-001: The repository checker catches drift across skills, Bundle files, and approved Specs in automated tests.
- SC-002: The check finishes in under one second on this repository.

## Out of scope

Auto-fixing findings; checking prose quality; validating external HTTP URLs; verifying whether a specific Git diff added a `docs/log.md` entry (left to review).

## Decisions

- [ADR 0003](../docs/adr/0003-agentic-repository-layout.md)
