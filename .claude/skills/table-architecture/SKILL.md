---
name: table-architecture
description: Enforce the AirUI Table composition (TableWrapper > Table > TableHeader/TableBody > TableRow > TableCell, plus pagination and EmptyState). Use whenever building or editing a data table, a table demo, or table pagination.
---

# table-architecture

Canonical reference: `docs/content/docs/components/table.md` (`## Architecture`). Components live in `packages/air-ui-ds/components/tables/`.

## Structure

```vue
<TableWrapper v-if="items.length">
    <Table>
        <TableHeader>
            <TableHeaderCell>Column</TableHeaderCell>
            <TableHeaderCell><!-- Cell actions --></TableHeaderCell>
        </TableHeader>
        <TableBody>
            <TableRow v-for="(item, index) in paginatedData" :key="index">
                <TableCell>{{ item.col1 }}</TableCell>
                <TableCellActions>
                    <ActionIconButton :size="ButtonSize.MD" icon="mdi:eye-outline" />
                </TableCellActions>
            </TableRow>
        </TableBody>
    </Table>
    <ButtonPagination
        v-model:modelValue="currentPage"
        v-model:items-per-page="currentItemsPerPage"
        :totalItems="items.length"
    />
</TableWrapper>
<EmptyState v-else />
```

```ts
const currentPage = ref(1)
const currentItemsPerPage = ref(10)
const paginatedData = computed(() => getPaginatedData(items, currentPage.value, currentItemsPerPage.value))
```

## Rules

1. Root is `TableWrapper`; `Table` is inside it, and pagination sits inside the wrapper after `Table`.
2. `Table` contains exactly `TableHeader` then `TableBody`. Header holds `TableHeaderCell`, body holds `TableRow`, rows hold `TableCell` / `TableCellActions`. No raw `<tr>`, `<td>`, `<th>`.
3. Header cell count equals row cell count. An actions column has an empty `TableHeaderCell` and a `TableCellActions` per row.
4. Render rows from the paginated array (`getPaginatedData`), never from the full array when pagination is on.
5. Always provide the empty fallback: `v-if` on the wrapper and `<EmptyState v-else />`.
6. Row actions use `ActionIconButton` inside `TableCellActions`.
7. Pagination: `ButtonPagination` (with rows-per-page) or `SimplePagination`; reuse these, do not build custom ones.

## Checklist before finishing

- [ ] `TableWrapper > Table > TableHeader + TableBody`.
- [ ] No raw table tags.
- [ ] Header and cell counts match.
- [ ] Pagination bound to `currentPage` / `currentItemsPerPage`; `EmptyState` fallback present.
