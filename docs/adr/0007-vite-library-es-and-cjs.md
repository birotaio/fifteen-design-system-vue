---
type: ADR
title: Vite library build with preserved modules, ES and CJS output
description: Vite library build with preserved modules, ES and CJS output
status: stable
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
decision_date: 2022-06-25T00:00:00Z
---

# 0007. Vite library build with preserved modules, ES and CJS output

## Context

The first library build was ES only (commit `7c1462a`, 2022-06-03, Confirmed). Some consumers needed CommonJS (To confirm which ones).

## Decision

The library is built with Vite in lib mode, in both `es` and `cjs` formats, with `preserveModules: true` so that each source file is emitted separately (tree-shakable). Files coming from `node_modules` (such as the bundled popper) are renamed to `vendor/`: this was needed so that their content is copied when the package is installed from npm (Confirmed: code comment, commit `f83e7e7`).

## Alternatives considered

- ES only: dropped when CJS was added (commit `2712621`); consumer need To confirm.
- A single bundled file: Inferred as rejected, since it prevents per-component tree-shaking.

## Consequences

- Output is larger on disk but tree-shakable.
- The `dist/` layout (`es/`, `cjs/`, `types/`) is part of the package's public contract through `exports` in `package.json`.
- Types are generated separately with `vite-plugin-dts`.

## Sources

- Commits `7c1462a`, `2712621` (2022-06-25), `f83e7e7` (2023-09-04).
- `vite.config.ts` (`build.lib.formats`, `output.preserveModules`, `entryFileNames`).
