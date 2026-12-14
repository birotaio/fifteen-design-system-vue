---
type: ADR
title: Storybook as the component catalog and test bed
description: Storybook as the component catalog and test bed
status: stable
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
decision_date: 2022-06-01T00:00:00Z
---

# 0003. Storybook as the component catalog and test bed

## Context

The library needed a place to develop, show and document components in isolation. Storybook was set up from the start (Confirmed: commits `4565118` and `8aa3668`).

## Decision

Storybook is the single catalog of components. Every component has a story in `stories/`, and the built Storybook is deployed to GitHub Pages on every push to `master`.

## Alternatives considered

- Other catalogs (Histoire, a hand-made playground): To confirm.
- Written documentation of props: Inferred as rejected; stories carry props through `vue-component-meta` docgen.

## Consequences

- A component without a story is not documented nor visible in the catalog.
- Storybook merges the library's Vite config (`.storybook/main.ts`) and must drop the duplicate `vite:vue` plugin.
- Major Storybook upgrades require work (Storybook 8 in 2024, 10 today).

## Sources

- Commits `4565118`, `8aa3668` (2022-06-01), `dffbe25` (2024-09-24, Storybook 8).
- `.storybook/main.ts`, `.github/workflows/storybook.yml`.
- README "Authoring" section (before the docs restructuring).
