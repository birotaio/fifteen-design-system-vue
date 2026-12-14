---
type: ADR
title: Externalize Vue, VueUse and vee-validate from the bundle
description: Externalize Vue, VueUse and vee-validate from the bundle
status: stable
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
decision_date: 2022-06-22T00:00:00Z
---

# 0006. Externalize Vue, VueUse and vee-validate from the bundle

## Context

The README states that the library "is based on `vue`, `@vueuse/core` and `vee-validate` which are made external" (Confirmed). Several of them hold global state or singletons (Vue instance, vee-validate form context), so duplicating them in the bundle would break the consuming app (Inferred).

## Decision

`vue`, `vue-router`, `@vueuse/core`, `libphonenumber-js`, `xss`, `vee-validate` and `@vee-validate/rules` are external in `vite.config.ts`: they are resolved from `node_modules`, not copied into the bundle. A `DEV_BUILD` mode keeps vee-validate bundled so that a symlinked local build works (`pnpm dev:build`).

## Alternatives considered

- Bundling everything: Inferred as rejected (duplicate Vue / vee-validate instances).
- Declaring them as `peerDependencies`: not done; they are listed in `dependencies` (Confirmed: `package.json` has no `peerDependencies`). Reason To confirm.

## Consequences

- The package manager installs these packages next to the library; the app's bundler resolves a single copy, so version ranges must stay compatible with the app's.
- Local linking needs the `DEV_BUILD` workaround.

## Sources

- Commit `0df835b` (2022-06-22, "build in dev mode for symlink to work with vee-validate").
- `vite.config.ts` (`build.rollupOptions.external`), `package.json` (`dev:build`).
