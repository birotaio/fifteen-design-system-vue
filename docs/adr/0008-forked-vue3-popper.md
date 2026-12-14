---
type: ADR
title: Use and bundle a Fifteen fork of vue3-popper
description: Use and bundle a Fifteen fork of vue3-popper
status: stable
owner: web
verified:
  by: human:arhubi
  at: 2026-12-14T00:00:00Z
decision_date: 2022-12-27T00:00:00Z
---

# 0008. Use and bundle a Fifteen fork of vue3-popper

## Context

`FPopup` and `FMenu` rely on `vue3-popper`. In December 2022 the dependency was switched from the npm release (`^1.5.0`) to a GitHub fork, `qnp/vue3-popper` (Confirmed: commit `5cbb630`). The fork was needed for a missing feature (Confirmed, source: user). The feature is most likely the `strategy` prop (`absolute` or `fixed`): the fork documents it in its README, and `FMenu` started passing `strategy="fixed"` to `Popper` the same day (Inferred: commit `5402a2f`, 2022-12-27).

## Decision

Use a Fifteen-maintained fork of `vue3-popper`. It is first installed from GitHub and built in a postinstall script, then published as `@fifteen/vue3-popper` on the self-hosted npm registry (commits `921b6c6`, `30054b5`, 2024-12-09). Unlike the other dependencies, it is bundled into the library (under `vendor/`).

## Alternatives considered

- Upstream `vue3-popper`: rejected because it lacked the needed feature (Confirmed, source: user).
- Re-implementing the popper behavior: To confirm.

## Consequences

- Fifteen maintains the fork and must upgrade it manually (latest: commit `65dd816`, 2025-02-13).
- Consumers need nothing extra: the code is inside the package.
- Pitfall: do not add it to `external` in `vite.config.ts`.

## Sources

- User, 2026-12-14: fork created for a missing feature.
- Commits `5cbb630`, `5402a2f` (2022-12-27), `921b6c6`, `30054b5` (2024-12-09), `65dd816` (2025-02-13).
- `package.json` (`@fifteen/vue3-popper`), `vite.config.ts` (`vendor` rename).
