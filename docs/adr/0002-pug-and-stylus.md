---
type: ADR
title: Pug templates and Stylus styles
description: Pug templates and Stylus styles
status: stable
owner: web
verified:
  by: human:arhubi
  at: 2026-12-14T00:00:00Z
decision_date: 2022-05-31T00:00:00Z
---

# 0002. Pug templates and Stylus styles

## Context

Pug and Stylus were inherited from Fifteen's existing front-ends (Confirmed, source: user; present in the initial export, commit `4565118`). Control's ADR 0005 gives the same origin: they "came with the first Vue-based Fifteen front-ends".

## Decision

Component templates use Pug (`<template lang="pug">`) and styles use Stylus (`<style lang="stylus">`). Stylus helpers (`rem()`, `use-font()`, media-query mixins, color mixins) are injected in every component through `css.preprocessorOptions.stylus.imports` pointing to `src/styles/components.styl`.

## Alternatives considered

- Plain HTML templates with CSS or SCSS: not chosen, for consistency with the other Fifteen front-ends (Confirmed for the same choice in Control, ADR 0005 of the `control` repo; Inferred here).

## Consequences

- Contributors and consumers customizing styles need Stylus knowledge.
- Helpers are available without per-file imports, and are also shipped to consumers (`styles/components.styl`).
- Linting needs `eslint-plugin-vue-pug`.

## Sources

- User, 2026-12-14: inherited from existing projects.
- `control` repo, `docs/adr/0005-pug-stylus-bem.md`.
- Commit `4565118` (2022-05-31).
- `vite.config.ts` (`css.preprocessorOptions.stylus`), `.stylusrc`, `.eslintrc` (`plugin:vue-pug`).
