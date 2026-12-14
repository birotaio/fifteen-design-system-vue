---
type: Architecture
title: Library architecture
description: Structure of the Vue 3 design system library (components, styles, build, entry points)
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
sources:
  - resource: ../../src/index.ts
  - resource: ../../src/components
  - resource: ../../src/styles
  - resource: ../../scripts
  - resource: ../../vite.config.ts
---

# Library architecture

`@fifteen/design-system-vue` is a Vue 3 (Composition API + TypeScript) implementation of the Fifteen design system.

## Layout

- `src/components/`: components (`FButton.vue`); form components are in `src/components/form/`.
- `src/composables/`, `src/utils/`, `src/constants/`, `src/types/`: shared logic, design tokens and types.
- `src/styles/`: Stylus settings, helpers (`utils/`) and the theme (`theme.styl`).
- `src/rules/`: validation rules exposed under `@fifteen/design-system-vue/rules`.
- `src/resolvers/`: auto-import resolvers for `unplugin-auto-import` and `unplugin-vue-components`.
- `src/ui/`: internal UI helpers such as `FDebugMenu`.
- `stories/`: Storybook stories, one per component.
- `scripts/`: build scripts (library, theme, icons, Storybook), run through `pnpm build`.

## Public API

Everything public is exported from `src/index.ts`. Sub-entries (`resolvers`, `rules`, `router`, `ui`, `icons`, `flag-icons`, `credit-card-icons`) are declared in the `exports` field of `package.json`.

## Externals and bundling

`vue`, `@vueuse/core` and `vee-validate` are external: consumers provide them. `vue3-popper` is bundled in the library.

## Icons

Icons are not bundled by default. Consumers register the icons they need through the `createFds` plugin, which keeps them tree-shakable. See [consumer usage](../guides/consumer-usage.md).

## Build outputs

The build produces ES and CJS bundles, types, `style.css` and `theme.css`, plus fonts and Stylus helpers copied into `dist/`.
