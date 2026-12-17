---
name: setup
description: Install the AirUI design system (@imaginario27/air-ui-ds and @imaginario27/air-ui-utils) in a Nuxt project, or change its theme (brand colors, dark mode palette, new design tokens, disabling Tailwind's default colors). Use whenever the user asks to add, install or configure AirUI, start a Nuxt app with AirUI, fix a broken AirUI setup (missing styles, components not found), or customize AirUI colors and tokens.
---

# Installing and theming AirUI

The steps live in the docs, so they always match the latest release. Read the page before acting and follow it step by step; do not install from memory.

## Which page

Fetch with `get_doc_page` from the `airui` MCP server (or the raw markdown at `https://air-ui.netlify.app/raw<path>.md` if the server is not connected):

| Task | Page |
|---|---|
| Add AirUI to an existing Nuxt project | `/docs/getting-started/installation-from-existing` |
| Start a new Nuxt project with AirUI | `/docs/getting-started/installation-from-scratch` |
| Options in `app.config.ts` | `/docs/getting-started/configuration` |
| Brand colors, dark mode, new tokens, Tailwind defaults | `/docs/getting-started/theme/theme-customization` |
| Token names | `/docs/getting-started/theme/design-tokens` |

## Before changing anything

1. Check that it is a Nuxt project (`nuxt.config.ts`) and which Nuxt version it uses: AirUI is a Nuxt 4 layer.
2. Check what is already there: AirUI in `package.json`, `extends` in `nuxt.config.ts`, `assets/css/main.css` and `assets/css/theme/`. Fill the gaps instead of redoing steps.
3. Use the project's package manager (look for `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock` or `bun.lock`).

## Points that are easy to get wrong

- The CSS assets are **copied** from `node_modules/@imaginario27/air-ui-ds/assets` into the project, and the `@source` paths at the top of `main.css` must then point to the project's `node_modules`. Check them after copying.
- `nuxt.config.ts` must `extend` both packages and register the Tailwind Vite plugin.
- Theme colors are changed in the project's `assets/css/theme/` files, then regenerated with the scripts copied from `node_modules/@imaginario27/air-ui-ds/scripts/` (`update-ui-theme-colors.ts`, `generate-theme.ts`). Never edit `node_modules`.
- Every theme change needs its dark mode counterpart in `ui-theme.css`.

## Check

Start the dev server and render one component (for example `<ActionButton />`) to confirm the styles and auto-imports work. Report anything that failed.
