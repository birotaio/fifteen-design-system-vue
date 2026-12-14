---
type: Guide
title: Stylus helpers
description: How to import and use the Stylus helpers in components
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
sources:
  - resource: ../../src/styles/utils
  - resource: ../../src/styles/components.styl
---

# Stylus helpers

Import `@fifteen/design-system-vue/styles/components.styl` in a component's style tag, or for every component through the Vite config:

```ts
export default {
  css: { preprocessorOptions: { stylus: { imports: ['@fifteen/design-system-vue/styles/components.styl'] } } },
};
```

The helpers live in `src/styles/utils/`, one file per family. Read the file for the exact signature.

| Family | File | Helpers |
|---|---|---|
| Sizes | `sizes.styl` | `rem(value)` converts pixels to rem (unitless allowed) |
| Fonts | `font.styl` | `use-font(name)`, `clamped-fluid-size(xmin, ymin, xmax, ymax)` |
| Colors | `colors.styl` | `bg-color(name)`, `text-color(name)`, `bg-color-transition()`, `text-color-transition()` |
| Elevations | `elevations.styl` | `elevation(1..6)`, `elevation-light(1..6)`, `elevation-transition()` |
| Media queries | `breakpoints.styl` | `+media-down(bp)`, `+media-up(bp)`, `+media-between(bp)` with `bp` in `xxs, xs, sm, md, lg` |
| Others | `scrollbar.styl`, `misc.styl` | `scrollbars(thumbColor, trackColor)`, `merge-transition`, `merge-will-change` |

Color names are the ones in `colorDesignTokens` (`src/constants/colors.ts`). Font names are listed in `src/constants/typography.ts`.

```
+media-down('xs')
  // styles for screens smaller than xs
```
