---
name: accordion-architecture
description: Enforce the AirUI accordion composition (Accordion and AccordionGroup driven by items, AccordionItem rendered internally) and when to use Collapsible. Use whenever building or editing an accordion, FAQ or grouped expandable content.
---

# accordion-architecture

Canonical references: `docs/content/docs/components/accordion.md`, `accordion-group.md`, `collapsible.md`. Components live in `packages/air-ui-ds/components/accordions/` and `collapsibles/`.

## Structure

```vue
<Accordion :items="items" />

<AccordionGroup :items="items" defaultGroupName="General" />
```

```ts
const items: AccordionItem[] = [
    { id: 1, title: 'Question', content: 'Answer', group: 'General' },
]
```

## Rules

1. Accordions are data: every entry is an `AccordionItem` (`id`, `title`, `content`, optional `group`). `AccordionItem` components are rendered by `Accordion`; never write them by hand.
2. Items that belong to named sections use `AccordionGroup` with the `group` key, not several `Accordion`s under hand-written headings.
3. Group titles are configured with `defaultGroupName`, `defaultGroupPosition`, `titleCustomClass` and `titleTag`.
4. `id` values are unique across the array.
5. A single show/hide block with custom markup is a `Collapsible`, not an accordion with one item.

## Checklist before finishing

- [ ] `items` typed as `AccordionItem[]`, unique ids.
- [ ] `AccordionGroup` when groups exist.
- [ ] No hand-rendered `AccordionItem`.
