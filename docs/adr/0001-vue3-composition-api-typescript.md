---
type: ADR
title: Vue 3 Composition API and TypeScript design system for the corporate website
description: Vue 3 Composition API and TypeScript design system for the corporate website
status: stable
owner: web
verified:
  by: human:arhubi
  at: 2026-12-14T00:00:00Z
decision_date: 2022-05-31T00:00:00Z
---

# 0001. Vue 3 Composition API and TypeScript design system for the corporate website

## Context

The design system was created to build the corporate website, fifteen.eu (Confirmed, source: user). The first commit is an "initial export with storybook setup": the code was moved into its own repository (Confirmed: commit `4565118`). Why Vue 3 and TypeScript were picked is To confirm (Inferred: Vue 3 was the target of Fifteen's web apps at the time).

## Decision

The design system is a standalone Vue 3 library written with the Composition API and TypeScript, published as `@fifteen/design-system-vue`. The Options API is disabled in the build (`__VUE_OPTIONS_API__: false`), which shrinks the bundle and forbids Options API components.

## Alternatives considered

- Keeping the components inside the corporate website codebase: To confirm.
- Vue 2 or Options API components: To confirm.

## Consequences

- Consumers must run Vue 3.
- Components cannot be written with the Options API.
- Types are built and shipped with the package (`dist/types`).

## Sources

- User, 2026-12-14: the DS was created for the fifteen.eu corporate website.
- Commit `4565118` (2022-05-31), initial export.
- `vite.config.ts` (`define.__VUE_OPTIONS_API__`).
