---
type: Design System
title: Colors, typography and elevations
description: Where colors, typography and elevation tokens live and how to use them
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
---

# Colors, typography and elevations

Tokens stay in the code; this page only says where they are and how to use them.

- **Colors**: `colorDesignTokens` and `baseColorDesignTokens` in `src/constants/colors.ts`. Base colors are `neutral`, `primary`, `secondary`, `success`, `info`, `warning`, `danger`; each has `--light-N` and `--dark-N` variants. In components, accept a `Color` prop and apply it with the Stylus helpers `bg-color` / `text-color`, never raw hex values.
- **Typography**: font names in `src/constants/typography.ts`, applied with `use-font(name)`.
- **Elevations**: levels 1 to 6, applied with `elevation(n)` or `elevation-light(n)`.
- **Breakpoints**: `xxs`, `xs`, `sm`, `md`, `lg`, in `src/constants/breakpoints.ts`, used through `+media-down/up/between` and `useFBreakpoints`.
- **Theme**: Fifteen's values are CSS variables defined in `src/styles/theme.styl`.
- **Accessibility**: `eslint-plugin-vuejs-accessibility` runs in `pnpm lint`; honor `prefers-reduced-motion` for transitions.

See [Stylus helpers](../guides/stylus-helpers.md) for signatures.
