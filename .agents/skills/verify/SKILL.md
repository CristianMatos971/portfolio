---
name: verify
description: Run every check this repository defines (tests, repository consistency, build, commit messages) and report what fails. Use before committing, after finishing a task, or when asked whether the build is green.
---
# Verify

1. From the repository root run `npm run check`, then `npm run check:commits` when the branch has a remote.
2. Never run commands from `AGENTS.md` that mutate files (such as `npm run format` or `npm run log:add`) as part of this skill.
3. For every failing command, report the command and the last twenty lines of its output.
4. Do not fix anything as part of this skill. Fixing is a separate task with its own tests.
