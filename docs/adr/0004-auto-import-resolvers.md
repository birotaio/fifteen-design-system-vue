---
type: ADR
title: Ship unplugin auto-import resolvers to consumers
description: Ship unplugin auto-import resolvers to consumers
status: stable
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
decision_date: 2022-06-03T00:00:00Z
---

# 0004. Ship unplugin auto-import resolvers to consumers

## Context

The library itself uses `unplugin-auto-import` and `unplugin-vue-components` for components and composables (Confirmed: commit `d07257c`). Consumers import many `F*` components and composables.

## Decision

The package exposes `FifteenComponentsResolver` and `FifteenAutoImportsResolver` under `@fifteen/design-system-vue/resolvers`, so consumer apps can auto-import components and composables with the same plugins.

## Alternatives considered

- Explicit imports only: To confirm. (The library's own source later switched to explicit imports, commit `83b199e` "explicit imports everywhere", while resolvers stay public.)
- Global component registration plugin: To confirm.

## Consequences

- Consumers depend on `unplugin-*` only if they opt in.
- The resolvers must be updated when a component or composable is added or renamed (see `src/resolvers/`).

## Sources

- Commits `d07257c`, `0659f07` (2022-06-03), `83b199e`.
- `src/resolvers/index.ts`, README (now `docs/guides/consumer-usage.md`).
