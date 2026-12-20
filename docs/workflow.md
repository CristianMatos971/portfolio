---
type: Guide
title: "How we work with coding agents"
description: "The process from idea to merge, how much of it a change needs, practices, and which skill does what."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# How we work with coding agents

The agent does the work; the developer approves at clear checkpoints and owns every commit. This workflow is lightweight spec-driven development: write the spec before code on meaningful features, keep specs aligned with code, and scale the process to the size of the change.

## The steps

| Step | Question | Artefact in this repository | Checkpoint | Skill |
|---|---|---|---|---|
| 0 Ground rules | What is always true here? | `AGENTS.md`, `GLOSSARY.md`, `docs/adr/` | Reviewed like code | `writing-for-agents`, `adr` |
| 1 Clarify | What do we actually want, and what did we assume? | Answered questions; decisions become ADRs, terms enter `GLOSSARY.md` | Developer answers; agent asks and researches | `grill-with-docs`, `grill-me`, `research` |
| 2 Specify | What must be true when we are done? | `specs/NNNN-slug.md` | Approve the spec before coding | `spec`, `to-spec` |
| 3 Plan | How will we build it? | `specs/NNNN-slug.plan.md`; ADRs for hard-to-reverse choices | Review the plan | `to-spec`, `adr` |
| 4 Decompose | In what order, in what pieces? | Issues or small vertical slices (for multi-session work) | Agree on slice order | `to-tickets` |
| 5 Implement | Build one slice | Code and verification on a `feat/<slug>` branch | Read every diff; merge only what you can explain | `implement`, `tdd` |
| 6 Verify | Does it satisfy the spec and rules? | Review against spec + `AGENTS.md`; run `npm run check` | Automated check + human review | `code-review`, `verify` |
| 7 Learn | What did we get wrong, and where does it go? | Rule in `AGENTS.md`, superseded ADR, updated spec, or log entry | Developer decides what becomes permanent | `writing-for-agents`, `adr` |

## How much process a change needs

| Change | Steps | Typical session |
|---|---|---|
| Typo, styling tweak, small fix | 5, 6 | Describe it, apply it, inspect the diff |
| Bug | 1 (reproduce), 5, 6, 7 | `diagnosing-bugs`: reproduce, fix, add a rule if repeated |
| Small feature (one session) | 1, 2, 5, 6 | `grill-with-docs` → `spec` / `to-spec` → approve → `implement` → `code-review` |
| Large feature (multiple sessions) | all | Approved spec + plan → slices (`to-tickets`) → one branch/session per slice |
| Exploring an idea | none yet | Prototype on a throwaway branch; promote survivors back to step 1 |

## Practices

- **Keep `AGENTS.md` short:** always-on rules and task-shaped pointers only.
- **Review specs before code:** catching a wrong assumption in a 30-line spec takes minutes; catching it in a diff takes hours.
- **Read every diff:** commit only what you understand and can explain.
- **Conventional Commits:** enforced locally by `tools/hooks/commit-msg` and in CI by `.github/workflows/commits.yml`.
- **Corrected twice becomes a rule:** put permanent guidance in `AGENTS.md` or a relevant ADR/skill.

## Skills in `.agents/skills/`

- **Repository-aware skills:** `adr`, `spec`, `verify` (adapted to `npm run check` and `tools/log-add.js`).
- **Engineering skills:** `grill-with-docs`, `grill-me`, `grilling`, `domain-modeling`, `research`, `to-spec`, `to-tickets`, `implement`, `tdd`, `code-review`, `diagnosing-bugs`, `handoff`, `writing-for-agents`.

## Sources

- [agentic-repo-template](https://github.com/mattpocock/skills) workflow conventions
- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)
