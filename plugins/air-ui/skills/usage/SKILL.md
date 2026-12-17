---
name: usage
description: Build or change UI with the AirUI design system in a Nuxt project that depends on @imaginario27/air-ui-ds. Use whenever you create or edit a .vue page, layout or component, add a button, form, modal, table, alert or any other UI element, style something with Tailwind classes, or write a helper in such a project. Not for working inside the AirUI monorepo itself.
---

# Using AirUI in a project

AirUI is a Nuxt layer. Its components, composables, enums and utils are auto-imported by the project, and its Tailwind theme exposes semantic color tokens. Code written in this project should look like it was built with AirUI, not next to it.

## Before writing UI

1. **Check the installed version.** Read `version` in `node_modules/@imaginario27/air-ui-ds/package.json` (and `@imaginario27/air-ui-utils` if helpers are involved).
2. **Look for an existing component** before writing markup. Use the `airui` MCP server: `search_docs` with one or two keywords (`button`, `select`, `modal`), or `list_doc_pages` to browse. AirUI has more than 100 components, so assume one exists until the search says otherwise.
3. **Read its page** with `get_doc_page` (path such as `/docs/components/action-button`) to get props, enums, slots and emits.
4. **The installed code is the source of truth.** The docs describe the latest release. If the project pins an older version, or the docs and the code disagree, read `node_modules/@imaginario27/air-ui-ds/components/**/<Name>.vue` and `models/enums/*.ts` and follow them.

If the `airui` MCP server is not connected, read the component source in `node_modules` directly, or the raw docs at `https://air-ui.netlify.app/raw/docs/components/<kebab-name>.md`.

## Rules

- **No imports for AirUI code.** Components (`<ActionButton>`), composables (`useToast`), enums (`ButtonStyleType`) and utils are auto-imported. Never `import` them from `@imaginario27/air-ui-ds/...`.
- **Bind enum members, not strings.** When a prop has an enum, write `:styleType="ButtonStyleType.DELETE_FILLED"` and `:size="ButtonSize.MD"`, never `styleType="delete-filled"` or `:size="'md'"`. In the docs, the `enums:` block of `::component-code` maps each prop to its enum, and each option's `text` is the member name (`value: delete-filled`, `text: DELETE_FILLED` → `ButtonStyleType.DELETE_FILLED`). Use raw strings only for props without an enum.
- **Semantic tokens only.** Use `bg-background-*`, `text-text-*`, `border-border-*`, `text-icon-*`, `rounded-button`, `opacity-disabled`, `spacing-*`. Never use the raw Tailwind palette (`bg-red-500`, `text-gray-700`), `text-white`/`bg-black`, hex values or arbitrary colors (`bg-[#fff]`). Get the token list with `get_doc_page("/docs/getting-started/theme/design-tokens")`. If no token fits, say so to the user; do not invent a color. A new token belongs in the project's `assets/css/theme/ui-theme.css` followed by `npm run generate-theme` (see the `setup` skill).
- **Extend, don't fork.** Prefer props, slots and `class` on an AirUI component over copying its markup into a new component.
- **Utils before helpers.** Before writing a helper for dates, numbers, strings, colors, form validation, pagination or tables, check `node_modules/@imaginario27/air-ui-utils/utils/` and `composables/`, or the Utilities section of the docs (`search_docs`).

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
