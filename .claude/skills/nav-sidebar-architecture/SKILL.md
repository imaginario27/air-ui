---
name: nav-sidebar-architecture
description: Enforce the AirUI NavSidebar composition (data-driven menuItems plus sidebar slots). Use whenever building or editing a sidebar navigation, an app shell side menu or nested menu items.
---

# nav-sidebar-architecture

Canonical reference: `docs/content/docs/components/nav-sidebar.md`. Components live in `packages/air-ui-ds/components/navigation/nav-sidebar/`. `NavSidebarMenu`, `NavSidebarMenuItem`, `NavSidebarMenuItemsTree` and `NavSidebarMenuSectionTitle` are rendered internally by `NavSidebar`.

## Structure

```vue
<NavSidebar sidebarId="main-sidebar" :menuItems v-model:isCollapsed="isCollapsed">
    <template #sidebar-header>…</template>
    <template #sidebar-menu-prefix-content>…</template>
    <template #sidebar-menu-suffix-content>…</template>
    <template #sidebar-footer>…</template>
</NavSidebar>
```

```ts
const menuItems = [
    { isSectionTitle: true, text: 'Section', icon: 'mdi:bullseye' },
    { text: 'Item', icon: 'mdi:help', to: '/item' },
    { isDivider: true },
    { text: 'Parent', icon: 'mdi:help', children: [{ text: 'Child', to: '/child' }] },
]
```

## Rules

1. The menu is data: build it with `menuItems` (`isSectionTitle`, `isDivider`, `children` for nested levels). Do not render `NavSidebarMenuItem` or `NavSidebarMenuSectionTitle` by hand inside the sidebar.
2. Extra content goes in the documented slots only: `sidebar-header`, `sidebar-menu`, `sidebar-menu-prefix-content`, `sidebar-menu-suffix-content`, `sidebar-footer`. Use `sidebar-menu` only to replace the generated menu completely.
3. A unique `sidebarId` is required. Collapse state is bound with `v-model:isCollapsed`; widths come from `expandedWidth` / `collapsedWidth`.
4. User blocks at the bottom use `sidebar-footer` (or `BottomUserNavBar` for mobile), not a custom absolute-positioned div.
5. Horizontal navigation uses `NavMenu` (`navigation/nav-menu`), not `NavSidebar`.

## Checklist before finishing

- [ ] `menuItems` data; no hand-rendered menu items.
- [ ] Only documented slots used.
- [ ] `sidebarId` set; collapse bound.
