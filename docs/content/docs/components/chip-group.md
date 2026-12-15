## Component

::component-code
---
srcDir: 'chips/ChipGroup.vue'
props:
    items:
        - value: "design"
          text: "Design"
          icon: "mdi:palette-outline"
        - value: "frontend"
          text: "Frontend"
          icon: "mdi:language-html5"
        - value: "backend"
          text: "Backend"
          icon: "mdi:server"
        - value: "devops"
          text: "DevOps"
          icon: "mdi:cloud-outline"
          disabled: true
    modelValue:
        - "design"
        - "frontend"
    multiple: true
    size: "md"
    activeStyle: "primary-brand-filled"
    removable: false
    disabled: false
    ariaLabel: "Areas"
items:
    size:
        - value: sm
          text: SM
        - value: md
          text: MD
        - value: lg
          text: LG
    activeStyle:
        - value: primary-brand-filled
          text: PRIMARY_BRAND_FILLED
        - value: secondary-brand-filled
          text: SECONDARY_BRAND_FILLED
        - value: neutral-filled
          text: NEUTRAL_FILLED
enums:
    size: "ChipSize"
    activeStyle: "ChipActiveStyle"
external:
  - items
  - modelValue
externalTypes:
  - ChipGroupItem[]
propsSettingsExcludedProps: ['items', 'modelValue']
previewBackground: 'white'
---
::

## Props

::props-table
---
props: [
    {
        "name": "items",
        "default": "[]",
        "type": "ChipGroupItem[]",
    },
    {
        "name": "modelValue",
        "default": "null",
        "type": "string | number | (string | number)[] | null",
    },
    {
        "name": "multiple",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "size",
        "default": "ChipSize.MD",
        "type": "ChipSize",
    },
    {
        "name": "activeStyle",
        "default": "ChipActiveStyle.PRIMARY_BRAND_FILLED",
        "type": "ChipActiveStyle",
    },
    {
        "name": "removable",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "disabled",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "ariaLabel",
        "type": "string",
    },
]
---
::

## Usage

`ChipGroup` lays out several [Chip](/docs/components/chip) components and manages which of them are selected. Use it for filters and choices that are not part of a form. For a choice inside a form, use a field such as `ToggleButtonsGroupField`.

### items

Sets the chips of the group. Each item needs a `value` that identifies it and a `text`. It can also have an `icon` and be `disabled`.

```vue
<template>
    <ChipGroup v-model="selected" :items />
</template>

<script setup lang="ts">
const items: ChipGroupItem[] = [
    { value: 'design', text: 'Design', icon: 'mdi:palette-outline' },
    { value: 'frontend', text: 'Frontend' },
    { value: 'backend', text: 'Backend', disabled: true },
]

const selected = ref<string | null>(null)
</script>
```

- **Type:** `ChipGroupItem[]`
- **Default:** `[]`

#### TypeScript Interface

```ts
type ChipGroupValue = string | number

interface ChipGroupItem {
    value: ChipGroupValue // Identifies the chip. It must be unique in the group
    text: string
    icon?: string
    disabled?: boolean
}
```

### modelValue

Sets the selected chips. Bind it with `v-model`. With `multiple` it is an array of values, and otherwise it is a single value or `null` when nothing is selected.

```vue
<template>
    <ChipGroup v-model="selected" :items />
</template>

<script setup lang="ts">
const selected = ref<string | null>('design')
</script>
```

- **Type:** `string | number | (string | number)[] | null`
- **Default:** `null`

### multiple

Allows selecting several chips at once. Clicking a selected chip removes it from the selection. Without `multiple`, selecting a chip replaces the previous one, and clicking the selected chip again clears the selection.

```vue
<template>
    <ChipGroup v-model="selected" :items multiple />
</template>

<script setup lang="ts">
const selected = ref<string[]>(['design', 'frontend'])
</script>
```

- **Type:** `boolean`
- **Default:** `false`

### size

Sets the size of every chip. It uses the `ChipSize` enum.

```vue
<template>
    <ChipGroup v-model="selected" :items :size="ChipSize.LG" />
</template>
```

- **Type:** `ChipSize`
- **Default:** `ChipSize.MD`

#### Options

::options-table
---
options: [
    { value: "SM", description: "24px high" },
    { value: "MD", description: "32px high" },
    { value: "LG", description: "40px high" },
]
---
::

### activeStyle

Sets the filled style that selected chips take. It uses the `ChipActiveStyle` enum.

```vue
<template>
    <ChipGroup
        v-model="selected"
        :items
        :activeStyle="ChipActiveStyle.NEUTRAL_FILLED"
    />
</template>
```

- **Type:** `ChipActiveStyle`
- **Default:** `ChipActiveStyle.PRIMARY_BRAND_FILLED`

#### Options

::options-table
---
options: [
    { value: "PRIMARY_BRAND_FILLED", description: "primary-brand-filled" },
    { value: "SECONDARY_BRAND_FILLED", description: "secondary-brand-filled" },
    { value: "NEUTRAL_FILLED", description: "neutral-filled" },
]
---
::

### removable

Adds a close button to every chip. Clicking it emits `@remove` with the item and does not change the selection. The group does not remove the item by itself: update your `items` when you receive the event.

```vue
<template>
    <ChipGroup
        v-model="selected"
        :items
        removable
        @remove="handleRemove"
    />
</template>
```

- **Type:** `boolean`
- **Default:** `false`
- **Emitter:** `@remove`

### disabled

Disables every chip of the group. To disable a single chip, set `disabled` on its item.

```vue
<template>
    <ChipGroup v-model="selected" :items disabled />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### ariaLabel

Sets the accessible name of the group, so screen readers announce what the chips are for, for example "Areas". Set it when there is no visible label next to the group.

```vue
<template>
    <ChipGroup v-model="selected" :items ariaLabel="Areas" />
</template>
```

- **Type:** `string`

## Accessibility

The group has `role="group"` and each chip is a toggle button with `aria-pressed`. Users move between chips with `Tab` and toggle them with `Enter` or `Space`. Set `ariaLabel` so the group has a name.

## Emits

::options-table
---
options: [
    {
        value: "@update:modelValue",
        description: "Emits the new selection when a chip is toggled. It is an array with `multiple`, and a single value or `null` otherwise.",
    },
    {
        value: "@remove",
        description: "Emits the `ChipGroupItem` whose close button was clicked, while using `removable`.",
    },
]
---
::

#### Example

```vue
<template>
    <ChipGroup
        v-model="selected"
        :items
        multiple
        removable
        @remove="handleRemove"
    />
</template>

<script setup lang="ts">
const items = ref<ChipGroupItem[]>([
    { value: 'design', text: 'Design' },
    { value: 'frontend', text: 'Frontend' },
])
const selected = ref<string[]>([])

const handleRemove = (item: ChipGroupItem) => {
    items.value = items.value.filter((current) => current.value !== item.value)
    selected.value = selected.value.filter((value) => value !== item.value)
}
</script>
```
