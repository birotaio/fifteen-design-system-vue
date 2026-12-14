---
type: ADR
title: Single package with several entry points
description: Single package with several entry points
status: stable
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
decision_date: 2023-09-01T00:00:00Z
---

# 0009. Single package with several entry points

## Context

Before September 2023, rules and router components were built with their own Vite and TypeScript configs (`vite.config.rules.ts`, `vite.config.router.ts`, `tsconfig.rules.json`, `tsconfig.router.json`). Commit `269dc20` ("dramatically improve and simplify build steps") removed them (Confirmed).

## Decision

One package, one Vite config with multiple inputs: `index`, `icons`, `rules`, `resolvers`, `router` and `ui`. Sub-paths are exposed through the `exports` field of `package.json` (`@fifteen/design-system-vue/rules`, `/resolvers`, `/router`, `/ui`, `/icons`, and icon sets).

## Alternatives considered

- One config per entry point: the previous setup, replaced to simplify the build (Confirmed).
- Separate npm packages per entry point: To confirm.

## Consequences

- Heavy or optional parts (`rules`, `router`) are only loaded when imported.
- Adding an entry point means editing `vite.config.ts` inputs, `package.json` `exports` and `files`, and a root `.d.ts` file for typing.

## Sources

- Commit `269dc20` (2023-09-01).
- `vite.config.ts` (`rollupOptions.input`), `package.json` (`exports`, `files`).
