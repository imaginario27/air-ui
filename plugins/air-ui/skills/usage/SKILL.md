---
name: usage
description: Build or change UI with the AirUI design system in a Nuxt project that depends on @imaginario27/air-ui-ds. Use whenever you create or edit a .vue page, layout or component, add a button, form, modal, table, alert or any other UI element, style something with Tailwind classes, or write a helper in such a project. Not for working inside the AirUI monorepo itself.
---

# Using AirUI in a project

AirUI is a Nuxt layer. Its components, composables, enums and utils are auto-imported by the project, and its Tailwind theme exposes semantic color tokens. Code written in this project should look like it was built with AirUI, not next to it.

## Two sources of truth

- **The installed version** (MCP server `airui-local`, reads `node_modules`): exact for this project. Use it for props, enums, slots, emits, utils and changelog.
- **The docs** (MCP server `airui`, `https://air-ui.netlify.app`): describe the latest release. Use them to discover components (`search_docs`), read guides and usage notes (`get_doc_page`), see a ready example (`get_component_api` has an `example`) and get the design tokens (`get_design_tokens`, filter by `type` or `query`).

When the two disagree, the installed version wins.

## Before writing UI

1. **Find an existing component** before writing markup. `search_docs` with one or two keywords (`button`, `select`, `modal`), or `list_installed_components` (filter by `category`). AirUI has more than 100 components, so assume one exists until the search says otherwise.
2. **Read its API from the installed version** with `get_installed_component_api` (props, the enum members to bind, emits, slots). For an enum on its own: `get_installed_enum`. For helpers and composables: `get_installed_util`.
3. **Read the docs page** (`get_doc_page`, for example `/docs/components/action-button`) when you need usage notes beyond the API.

`get_installed_versions` shows which versions are installed. If AirUI is not installed yet, use the `setup` skill. If the `airui-local` server is not connected, read `node_modules/@imaginario27/air-ui-ds/components/**/<Name>.vue` and `models/enums/*.ts` directly.

## Rules

- **No imports for AirUI code.** Components (`<ActionButton>`), composables (`useToast`), enums (`ButtonStyleType`) and utils are auto-imported. Never `import` them from `@imaginario27/air-ui-ds/...`.
- **Bind enum members, not strings.** When a prop has an enum, write `:styleType="ButtonStyleType.DELETE_FILLED"` and `:size="ButtonSize.MD"`, never `styleType="delete-filled"` or `:size="'md'"`. `get_installed_component_api` lists the member to bind for each value. Use raw strings only for props without an enum.
- **Semantic tokens only.** Use `bg-background-*`, `text-text-*`, `border-border-*`, `text-icon-*`, `rounded-button`, `opacity-disabled`, `spacing-*`. Never use the raw Tailwind palette (`bg-red-500`, `text-gray-700`), `text-white`/`bg-black`, hex values or arbitrary colors (`bg-[#fff]`). If no token fits, say so to the user; do not invent a color. A new token belongs in the project's `assets/css/theme/ui-theme.css` followed by `npm run generate-theme` (see the `setup` skill).
- **Extend, don't fork.** Prefer props, slots and `class` on an AirUI component over copying its markup into a new component.
- **Utils before helpers.** Before writing a helper for dates, numbers, strings, colors, form validation, pagination or tables, look for it with `get_installed_util` or `search_docs`.

## Related skills

`forms` for forms and validation, `migrate` to convert existing UI, `audit` to check a project, `upgrade` to update AirUI, `setup` to install it or change the theme.

## Example

```vue
<template>
    <ActionButton
        text="Delete project"
        icon="mdi:delete-outline"
        :iconPosition="IconPosition.LEFT"
        :styleType="ButtonStyleType.DELETE_FILLED"
        :size="ButtonSize.MD"
        @click="onDelete"
    />
</template>

<script setup lang="ts">
const onDelete = () => {
    // ...
}
</script>
```
