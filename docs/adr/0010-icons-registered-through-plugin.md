---
type: ADR
title: Icons registered by the app through the createFds plugin
description: Icons registered by the app through the createFds plugin
status: stable
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
decision_date: 2023-09-01T00:00:00Z
---

# 0010. Icons registered by the app through the createFds plugin

## Context

Icons, flags and credit-card icons make up a large share of the package. Commit `6d175b9` is titled "rework how to use and declare icons (tree-shaking enabled !)" (Confirmed).

## Decision

The library does not load any icon by itself. The app creates the plugin with `createFds({ icons, flagIcons, creditCardIcons })` and passes only the icons it uses. The plugin provides them through Vue's `provide`/`inject` (`src/createFds.ts`, `src/composables/useIcon.ts`). SVG sources are processed by `scripts/build-icons.mjs` and exposed under `@fifteen/design-system-vue/icons`, `/flag-icons` and `/credit-card-icons`.

## Alternatives considered

- Bundling all icons inside `FIcon`: previous behavior, replaced to enable tree-shaking (Confirmed).
- Registering every icon in the app (`import * as icons`): still supported, but not recommended.

## Consequences

- Apps must register icons, otherwise `FIcon`, `FFlagIcon` and `FCreditCardIcon` render nothing.
- Bundle size depends on the icons the app picks.
- The build runs the icon script before the library build (`scripts/build.mjs`).

## Sources

- Commits `6d175b9`, `b3ae363` (2023-09-01).
- `src/createFds.ts`, `src/composables/useIcon.ts`, `scripts/build-icons.mjs`.
