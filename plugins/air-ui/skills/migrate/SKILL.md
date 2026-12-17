---
name: migrate
description: Convert hand-written UI (plain HTML with Tailwind, or another component library) into AirUI components in a Nuxt project. Use when the user asks to migrate, convert, port or replace existing UI with AirUI, or to adopt AirUI in an existing page or component.
---

# Migrating existing UI to AirUI

Work one file or one screen at a time, so each step can be reviewed and reverted.

## 1. Check the project

Call `get_installed_versions`. If AirUI is not installed, use the `setup` skill first.

## 2. Inventory the UI to convert

Read the file and list its building blocks: buttons, fields, modals, alerts, tables, tabs, menus, badges, cards, loaders. Run the `audit` report on the file's directory (`node "${CLAUDE_PLUGIN_ROOT}/bin/audit.mjs" <dir>`) to see native elements and hardcoded colors already found.

## 3. Map each block to a component

For each block: `search_docs` (remote `airui` server) with one or two keywords, or `list_installed_components` and filter by category. Then read the exact API with `get_installed_component_api`. Prefer an AirUI component over a custom one even if it needs a prop or slot to match. If nothing fits, say so and keep the original markup for that block.

## 4. Convert

- Replace markup with the component; keep the behavior (handlers, `v-model`, conditions).
- Bind enum members (`:styleType="ButtonStyleType.DELETE_FILLED"`), never strings.
- Replace colors with semantic tokens (`bg-background-*`, `text-text-*`, `border-border-*`, `text-icon-*`). Choose the token by meaning (danger, success, neutral), not by the closest hue. Names: `get_design_tokens`.
- Remove classes the component already applies (padding, radius, focus ring).
- Do not import AirUI components, enums or utils.
- For forms, follow the `forms` skill.

## 5. Check

Run the audit again on the converted files, then the project's typecheck and tests if it has them. Start the dev server and look at the screen if the project has one. Summarize for the user what was converted, what was left as is and why, and any visual difference you expect (spacing, sizes, states).
