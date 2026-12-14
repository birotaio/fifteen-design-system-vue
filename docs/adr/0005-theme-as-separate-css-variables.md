---
type: ADR
title: Fifteen theme as a separate CSS file made of CSS variables
description: Fifteen theme as a separate CSS file made of CSS variables
status: stable
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
decision_date: 2022-06-03T00:00:00Z
---

# 0005. Fifteen theme as a separate CSS file made of CSS variables

## Context

Components must follow Fifteen's visual identity, yet the library is meant to be a design system others could theme. Commit `3722a4c` states the goal "use 100% of css variables" (Confirmed).

## Decision

Components consume CSS variables only. Fifteen's values live in `src/styles/theme.styl`, built separately into `theme.css` (`scripts/build-theme.mjs`), while component styles go into `style.css`. Consumers import `style.css`, then optionally `theme.css`, or declare their own variables.

## Alternatives considered

- Bundling the theme in `style.css`: Inferred as rejected, since it would prevent theming.
- Theming through JS props or a provider: To confirm.

## Consequences

- Consumers must import two CSS files to get Fifteen's look.
- Design tokens exist twice: TS constants (`src/constants/`) and Stylus settings (`src/styles/settings/`), and must be kept in sync.
- Theming is possible without rebuilding the library.

## Sources

- Commits `3722a4c`, `784c4f8` (2022-06-03).
- `scripts/build-theme.mjs`, `src/styles/theme.styl`.
