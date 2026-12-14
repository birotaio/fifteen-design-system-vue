---
title: Release the package
type: guide
owner: web
last_reviewed: 2026-12-10
applies_to:
  - package.json
  - changelog.config.ts
---

# Release the package

1. Increment `version` in `package.json`.
2. Run `pnpm release` (or `pnpm release:beta` for a beta tag).

Unreleased changes are tracked in `CHANGELOG.unreleased.md`; the changelog is generated from commit types (see `changelog.config.ts`).

For local development, run `pnpm install`, then `pnpm husky` to install the git hooks, then `pnpm dev` to start Storybook.
