---
type: Guide
title: Add a component
description: How to add a component to the library
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
sources:
  - resource: ../../src/components
  - resource: ../../src/index.ts
  - resource: ../../stories
---

# Add a component

1. Create `src/components/FName.vue` (or `src/components/form/FName.vue` for a form field). Model file: `src/components/FButton.vue`.
2. Export it from `src/index.ts`, next to the other components.
3. Create `stories/FName.stories.ts`, modelled on `stories/FButton.stories.ts`.
4. Document every prop with a JSDoc comment (`vue/require-prop-comment` warns otherwise).
5. If the component uses colors, elevations or fonts, follow [styling](../design-system/styling.md).
6. Run `pnpm lint` and `pnpm test`.
