---
name: dropdown-architecture
description: Enforce the AirUI dropdown composition (DropdownMenu with items data, activator slot, DropdownSectionItem, DropdownMenuActions) and when to use ContextMenu, DropdownSelect or DropdownCombobox instead. Use whenever building or editing a menu, a dropdown, a context menu or a select-like popup.
---

# dropdown-architecture

Canonical references: `docs/content/docs/components/dropdown-menu.md`, `context-menu.md`, `dropdown-select.md`, `dropdown-combobox.md`. Components live in `packages/air-ui-ds/components/dropdowns/`.

## Pick the right component

| Need | Use |
|---|---|
| Action menu opened from a trigger | `DropdownMenu` |
| Right-click menu | `ContextMenu` |
| Choose one value from a list (standalone) | `DropdownSelect` |
| Choose a value with search | `DropdownCombobox` |
| Choose a value inside a form | `SelectField` / `ComboboxField` (see `form-architecture`) |

## DropdownMenu structure

```vue
<DropdownMenu :items="menuItems">
    <template #activator="{ isOpen }">
        <ActionButton text="Options" />
    </template>
</DropdownMenu>
```

Custom content replaces the data-driven list through the `items` slot (`#items="{ onClose }"`). Only in that case compose the children yourself: `DropdownMenuItem`, `DropdownSectionItem` (non-interactive section header) and `DropdownMenuActions` (container for actions, never added automatically).

## Rules

1. Default to the data-driven `items` prop (`DropdownMenuItem[]`, nested `children` for submenus, `sectionTitle` entries for headers). Do not hand-build a list of `DropdownMenuItem` when `items` covers it.
2. The trigger goes in the `activator` slot. Do not wrap `DropdownMenu` in a custom click handler to open it.
3. `DropdownMenuItem` and `DropdownSectionItem` only live inside `DropdownMenu` (or the select/combobox/context variants), never loose in a page.
4. Section titles use `DropdownSectionItem` / `sectionTitle`, not a styled `<div>`.
5. Select-like pickers use `DropdownSelect` / `DropdownCombobox` with `DropdownSelectItem`; do not fake them with `DropdownMenu`.

## Checklist before finishing

- [ ] Right component chosen from the table.
- [ ] `items` data used unless custom content is required.
- [ ] Trigger in `activator`.
