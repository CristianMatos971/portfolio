---
type: Architecture Decision Record
title: "Semantic Tailwind v4 color tokens for dark and light theming"
description: "Dark and light modes use semantic CSS variables mapped into Tailwind v4 @theme inline utilities."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# Semantic Tailwind v4 color tokens for dark and light theming

Components need to work seamlessly in both dark (default) and light themes without repeating `dark:` utility classes on every element or refactoring colors later. We define semantic tokens (`canvas`, `surface`, `surface-hover`, `line`, `ink`, `muted`, `brand`) in `src/index.css` under `:root` and `.dark`, map them via `@theme inline`, toggle `.dark` through `ThemeProvider`, and apply the saved/default theme early via an inline script in `index.html` to prevent flash of unstyled theme.

## Considered options

- **Raw `dark:` prefixes on every component**: noisy JSX and costly to re-theme later.
- **Third-party theme plugin (e.g., DaisyUI)**: fast presets, but adds external styling abstractions when only ~7 tokens are needed.
- **Build dark-only first and add light mode later**: would require refactoring hardcoded color utilities across all components.

## Consequences

- Palette adjustments happen in one place (`src/index.css`) without touching component JSX.
- All standard Tailwind modifiers (opacity like `bg-brand/10`, hover, responsive variants) work natively on semantic tokens.
