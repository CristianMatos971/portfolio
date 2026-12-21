# Personal Portfolio

Frontend-only personal portfolio web application built with React, JavaScript, Vite, Tailwind CSS v4, React Router, Motion, Lucide, and React Icons. Humans: read `README.md`. Agents: this file and the files it points to are your instructions.

## Layout

- `src/components/`: reusable UI components (e.g., `LanguageToggle.jsx`, `ThemeToggle.jsx`).
- `src/context/`: React contexts split into `.js` (context + hook) and `.jsx` (provider component) for Vite Fast Refresh and `oxlint` compliance.
- `src/i18n/`: modular UI copy split into `pt/`, `en/`, and `index.js`.
- `src/data/`: structured portfolio content (projects, experience, links) with `{ pt, en }` on translatable fields only.
- `GLOSSARY.md`: project terms and words to avoid.
- `docs/`: project knowledge beyond the code, kept as an Open Knowledge Format (OKF 0.2) bundle. `docs/index.md` lists every page; `docs/guide.md` explains how the folder is maintained.
- `specs/`: what each feature must do (`NNNN-slug.md`) and how it is built (`NNNN-slug.plan.md`); format in `specs/README.md`.
- `.agents/skills/`: reusable agent procedures in the Agent Skills format.
- `tools/`: zero-dependency Node.js repository scripts (`check-repo.js`, `check-commits.js`, `log-add.js`), Git hooks (`hooks/commit-msg`, `hooks/pre-push`), and their unit tests (`tests/`).

## Commands

Checks, all run by `npm run check` unless noted:

- Repository consistency: `npm run check:repo` (`node tools/check-repo.js`)
- Tool unit tests: `npm run test:tools` (`node --test tools/tests/*.test.js`)
- Production build: `npm run build` (`vite build`)
- Linter: `npm run lint` (`oxlint`)
- Commit messages of this branch against the remote's default branch: `npm run check:commits` (needs a remote, so not part of `npm run check`)

Other commands:

- Dev server: `npm run dev`
- Format all files: `npm run format`
- Log entry: `npm run log:add -- "**Update**: what and why, with a [link](page.md)"`

## Rules that always apply

- Write all code in English: file names, components, hooks, variables, functions, comments, and commit messages. Only user-facing copy/data in `src/i18n/` and `src/data/` contains Portuguese.
- Use the terms in `GLOSSARY.md`; do not invent synonyms. A new term goes into the glossary in the same change.
- Style components with Tailwind utility classes and the semantic color tokens defined in `src/index.css` (`canvas`, `surface`, `surface-hover`, `line`, `ink`, `muted`, `brand`). Avoid hardcoding raw light/dark hex or Slate classes for standard theme surfaces.
- Keep default language as Portuguese (`pt`) and default theme as dark (`dark`), persisting user overrides safely in `localStorage`.
- Split React Context providers (`.jsx`) from context/hook exports (`.js`) so Vite Fast Refresh and `react/only-export-components` stay clean.
- Do not run `oxlint` or `prettier` on every small edit during interactive chat — VS Code handles formatting on save (Prettier) and live linting (Oxc). Run `npm run check` and `npm run build` at task completion or when requested.
- Record decisions that are hard to reverse in `docs/adr/`, with the `adr` skill.
- Spec and code change together: a change that alters behaviour updates its spec, or states why not.
- Never commit secrets. `.env` files are ignored; do not paste their contents into prompts.
- Prefer the smallest change that satisfies the spec. Do not add dependencies without discussing the trade-off (and writing an ADR when non-obvious).
- The repository is the memory: anything worth remembering goes into a tracked file (a rule here, an ADR, a glossary term, a spec, or `docs/log.md`). Ephemeral working notes go into `.scratch/`, which Git ignores.

## Commits and pull requests

- Commit messages follow Conventional Commits 1.0.0: `<type>[(scope)][!]: <description>`, for example `feat(projects): add category filter` or `fix(theme): prevent dark mode flash`. Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. The description is imperative, starts lowercase, has no trailing period, and the header stays within 100 characters. Pull request titles and branch names are not checked by `check-commits.js`.
- A breaking change gets `!` before the colon and a `BREAKING CHANGE:` footer explaining the impact.
- The body explains why, not what; the diff shows what. Reference the spec (`Refs: specs/0001-hero.md, FR-002`) and issue (`Closes #12`) in footers when applicable.
- One logical change per commit: spec, test, and code of one change belong together; unrelated clean-ups go in their own commit.
- Branches are named `<type>/<short-slug>`, for example `feat/projects-gallery`. Never force-push a shared branch.
- Agents commit only when asked (running the `implement` skill counts) and add no tool footers or co-author trailers for themselves: the person who commits owns the change.
- Local hooks: `git config core.hooksPath tools/hooks` runs `commit-msg` (`node tools/check-commits.js --file "$1"`) on every commit and `pre-push` (`npm run check`, `npm run lint`) before every push.

## Workflow and where artefacts go

The flow is clarify, specify, plan, decompose, implement, verify; `docs/workflow.md` describes each step, how much process a change needs, and which skill does what:

- Decisions and terms found while clarifying: `docs/adr/` and `GLOSSARY.md`.
- Specs: one file per feature, `specs/NNNN-slug.md`, in the format of `specs/README.md`.
- Implementation and testing decisions: `specs/NNNN-slug.plan.md` next to the spec, or an ADR when hard to reverse. Never inside the spec.
- Research notes: `docs/research/YYYY-MM-DD-topic.md` with `type: Research note`, listed in `docs/index.md`, citing URLs.
- Raw outside material: `docs/sources/YYYY-MM-DD-topic.md` with `type: Source`, body as received. Files that cannot carry frontmatter stay outside `docs/`, in `raw/`.
- Anything created under `docs/`: frontmatter with a `type`, an entry in the nearest index (`docs/index.md` or `docs/adr/index.md`), and an entry in `docs/log.md` in the same change.
- Reviews check two axes: standards (this file, ADRs, `GLOSSARY.md`) and spec (the spec file and its FR/SC items).

## Agent skills

### Issue tracker

GitHub issues, through the `gh` CLI; specs are files in `specs/` that the issue links. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the root, plus `specs/`. See `docs/agents/domain.md`.

## Pointers: read these when the task calls for it

- How to work on a task, how much process it needs, which skill to use: `docs/workflow.md`.
- A term is unclear, or you are about to name something: `GLOSSARY.md`.
- System shape and design rationale: `docs/architecture.md`, then the ADRs it cites.
- A decision seems odd, or you are about to make one that is hard to reverse: `docs/adr/index.md` and the `adr` skill.
- What a feature must do: its file in `specs/`; how it is built: the `.plan.md` next to it.
- What happened before, or why a doc says what it says: `docs/log.md`, then `docs/sources/`.
- Procedures: `.agents/skills/*/SKILL.md`.
