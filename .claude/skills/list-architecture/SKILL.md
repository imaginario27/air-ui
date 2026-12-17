---
name: list-architecture
description: Enforce the AirUI List composition (List driven by items, ListItem rendered internally) and the VerticalStepper / Timeline data-driven pattern. Use whenever building or editing a list of items, a feature list, a vertical stepper or a timeline.
---

# list-architecture

Canonical references: `docs/content/docs/components/list.md`, `vertical-stepper.md`, `timeline.md`. Components live in `packages/air-ui-ds/components/lists/`, `steppers/vertical-stepper/` and `timelines/`.

## Structure

```vue
<List :items="items" :layout="…" hasSeparator />
```

`List` renders one `ListItem` per entry of `items`. A `ListItem` is only written by hand inside the `default` slot of `List`, when an item needs custom content.

`VerticalStepper` follows the same pattern: `:items` (`VerticalStepperItem[]`) renders each `VerticalStep`; the default slot is for extra content only. `Timeline` takes `items` too.

## Rules

1. Pass data through `items`; do not loop `<ListItem v-for>` in a page when `items` covers it. Check the item shape with the documented interface before inventing fields.
2. Layout is configured with props (`layout`, `cols`, `tabletCols`, `mobileCols`, `gapClass`, `hasSeparator`, `listItemIcon`, `listItemIconClass`), not by wrapping the list in a custom grid.
3. `ListItem` / `VerticalStep` are never used outside their parent.
4. A `<ul>`/`<li>` with icons and text is a `List`. Process steps are `VerticalStepper`; dated events are `Timeline`; tab-like flows are `TabStepper`.
5. Icons per item come from the item data, not from slot markup.

## Checklist before finishing

- [ ] Data via `items`; no loose child components.
- [ ] Layout via props.
- [ ] The right component (List, VerticalStepper, Timeline) for the content.
