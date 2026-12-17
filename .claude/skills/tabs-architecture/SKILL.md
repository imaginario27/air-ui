---
name: tabs-architecture
description: Enforce the AirUI tabs composition (TabsContainer > TabBar + TabContent). Use whenever building or editing tabs, tabbed content or route-based tab navigation.
---

# tabs-architecture

Canonical reference: `docs/content/docs/components/tabs.md`. Components live in `packages/air-ui-ds/components/tabs/`. The `Tab` component is internal to `TabBar`.

## Structure

```vue
<TabsContainer>
    <TabBar v-model="activeTabIndex" :tabs />

    <TabContent v-if="activeTabIndex === 0">…</TabContent>
    <TabContent v-else-if="activeTabIndex === 1">…</TabContent>
</TabsContainer>
```

```ts
const activeTabIndex = ref(0)
const tabs: TabItem[] = [{ text: 'Tab 1' }, { text: 'Tab 2', icon: 'mdi:cog-outline' }]
```

## Rules

1. `TabsContainer` is the root and holds one `TabBar` followed by the `TabContent` panels.
2. Tabs are data: pass `TabItem[]` (`text`, `icon`, `imgUrl`, `badgeValue`, `to`, `disabled`) to `TabBar` via `:tabs`. Never render `Tab` by hand inside the bar.
3. One `TabContent` per tab, switched with `v-if` / `v-else-if` on the `v-model` index. Do not hide panels with CSS.
4. Route-based tabs set `to` on each `TabItem`; the content then comes from the router, not from `TabContent` branches.
5. Styling goes through `tabStyle` and the other `TabBar` props, not custom classes on the tab buttons.
6. For step flows use `TabStepper` / `VerticalStepper`, not tabs.

## Checklist before finishing

- [ ] `TabsContainer > TabBar + TabContent`.
- [ ] `tabs` typed as `TabItem[]`; `v-model` index bound.
- [ ] One `TabContent` per tab.
