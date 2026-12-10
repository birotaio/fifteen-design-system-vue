---
title: Vue conventions
type: convention
owner: web
last_reviewed: 2026-12-07
managed-by: fowl
---

# Vue conventions

Managed by fowl: do not edit, run `fowl setup --sync`. Repo-specific rules go in `AGENTS.md` or in their own file in `docs/conventions/`.

- Prefer VueUse composables over custom implementations (`useLocalStorage`, `useDebounceFn`, `useEventListener`).
- Prefer `computed` over watchers; keep complex logic out of templates.
- Never use `<style scoped>`: write global styles with a component-specific class name (BEM-like, e.g. `.Tabs__item`) instead.
