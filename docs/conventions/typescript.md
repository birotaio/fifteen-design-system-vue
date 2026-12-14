---
type: Convention
title: TypeScript conventions
description: Shared TypeScript code conventions that no linter or formatter enforces
owner: web
verified:
  by: process:fowl
  at: 2026-12-03T00:00:00Z
managed-by: fowl
---

# TypeScript conventions

Managed by fowl: do not edit, run `fowl setup --sync`. Repo-specific rules go in `AGENTS.md` or in their own file in `docs/conventions/`.

- No inline comments, TODOs or refactoring notes unless explicitly requested. When requested, put the comment on the line above the code.
- JSDoc on every function and on business types, interfaces and enums: purpose, non-obvious `@param`, `@returns`. Skip `@param` for self-explanatory parameters (`id`, `name`).
- Prefer `switch` over a long `if/else if` chain when branching on discrete values.
- `UPPER_CASE` only for immutable module-scope constants, never inside a function.
- No abbreviations: `entry`, not `e`; `contentTypeDir`, not `ct`.
- Acronyms are single words: `ApiResponse`, `myApi.ts`, not `APIResponse`, `myAPI.ts`.
