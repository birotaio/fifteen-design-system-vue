# Agent instructions

Vue 3 + TypeScript component library published as `@fifteen/design-system-vue`. Components use Pug templates and Stylus styles.

## Commands

- Scripts live in `package.json`: dev (Storybook) is `pnpm dev`, tests `pnpm test`, lint `pnpm lint`, build `pnpm build`.
- Never run `pnpm type-check` without the user's consent.

## Conventions

- Shared conventions: before writing TypeScript or Vue code, read the matching file in `docs/conventions/`.
- Every new or changed component needs its story in `stories/`, named after the component: `stories/FButton.stories.ts`.
- Every public export goes through `src/index.ts`: `export { default as FButton } from '@/components/FButton.vue';`.
- Template order in `.vue` files is `template`, `style`, `script` (enforced by eslint).
- Component CSS classes are BEM-like and prefixed by the component name: `.FButton__container`.

## Never do

- Never edit generated files: `auto-imports.d.ts`, `components.d.ts`, files under `src/.generated/`.
- Never edit `docs/conventions/*` files marked `managed-by: fowl`: run `fowl setup --sync`.
- Never add `vue`, `@vueuse/core` or `vee-validate` to the bundle: they are external (see ADR 0006).
- Never commit or push without the user's consent.

## Pitfalls

- `vue3-popper` is bundled in the lib, unlike the other dependencies.
- Colors, elevations, fonts and breakpoints exist both as TS constants (`src/constants/`) and as Stylus settings (`src/styles/settings/`): keep both in sync.
- Ignore ADRs whose status is superseded or deprecated; only active ADRs apply.

## Where to find the rest

- Docs index: `docs/README.md`.
- Before a recurring change (add a field, a filter, a section…), read docs/README.md and follow the matching guide in docs/guides/; if none matches, say so.
- Design rules (colors, elevations, typography, accessibility): `docs/design-system/`.
- How the library is structured and built: `docs/architecture/`.
