---
type: Guide
title: Use the library in an app
description: How to install and use the library in an app
owner: web
verified:
  by: human:arhubi
  at: 2026-12-10T00:00:00Z
sources:
  - resource: ../../src/index.ts
  - resource: ../../src/createFds.ts
  - resource: ../../src/resolvers
  - resource: ../../src/rules
---

# Use the library in an app

## Install

```
pnpm add @fifteen/design-system-vue
```

Peer libraries `vue`, `@vueuse/core` and `vee-validate` must be installed by the app.

## Import components and styles

```ts
import { FButton, useFBreakpoints, colorDesignTokens } from '@fifteen/design-system-vue';
import '@fifteen/design-system-vue/style.css';
// Fifteen's look. Skip it to declare your own values for the CSS variables it exposes.
import '@fifteen/design-system-vue/theme.css';
```

## Icons

`FIcon`, `FFlagIcon` and `FCreditCardIcon` need the FDS plugin with the icons you use registered:

```ts
import { createFds } from '@fifteen/design-system-vue';
import { /* icon names */ } from '@fifteen/design-system-vue/icons';
import { /* flag names */ } from '@fifteen/design-system-vue/flag-icons';
import { /* card names */ } from '@fifteen/design-system-vue/credit-card-icons';

app.use(createFds({ icons: { /* … */ }, flagIcons: { /* … */ }, creditCardIcons: { /* … */ } }));
```

Registering everything with `import * as icons` works but defeats tree-shaking.

## Auto imports with Vite

```ts
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { FifteenAutoImportsResolver, FifteenComponentsResolver } from '@fifteen/design-system-vue/resolvers';

export default {
  plugins: [
    AutoImport({ resolvers: [FifteenAutoImportsResolver()] }),
    Components({ resolvers: [FifteenComponentsResolver()] }),
  ],
};
```

## Validation rules

`@fifteen/design-system-vue/rules` exposes rules picked from `@vee-validate/rules`, plus `phone` and `mask` (validates a string against a mask passed as parameter).

## Stylus helpers

See [Stylus helpers](stylus-helpers.md).
