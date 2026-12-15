## Component

::component-code
---
srcDir: 'chips/Chip.vue'
props:
    text: "Design"
    icon: null
    size: "md"
    modelValue: false
    activeStyle: "primary-brand-filled"
    removable: false
    disabled: false
    removeAriaLabel: null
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
emits:
    remove: "() => console.log('Chip removed')"
enums:
    size: "ChipSize"
    activeStyle: "ChipActiveStyle"
previewBackground: 'white'
---
::

## Props

::props-table
---
props: [
    {
        "name": "text",
        "default": "'Chip'",
        "type": "string",
    },
    {
        "name": "icon",
        "type": "string",
    },
    {
        "name": "size",
        "default": "ChipSize.MD",
        "type": "ChipSize",
    },
    {
        "name": "modelValue",
        "default": "false",
        "type": "boolean",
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
        "name": "removeAriaLabel",
        "type": "string",
    },
]
---
::

## Usage

A `Chip` is an interactive control, used for filters and choices. To show a status or a label that users cannot act on, use [Badge](/docs/components/badge) instead.

### text

Sets the label of the chip.

```vue
<template>
    <Chip text="Design" />
</template>
```

- **Type:** `string`
- **Default:** `'Chip'`

### icon

Shows an icon before the text. It accepts any valid icon name from the integrated icon library.

```vue
<template>
    <Chip text="Design" icon="mdi:palette-outline" />
</template>
```

- **Type:** `string`

### size

Sets the height and text size of the chip, and scales the icon and the close button with it. It uses the `ChipSize` enum.

```vue
<template>
    <Chip text="Design" :size="ChipSize.LG" />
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

### modelValue

Sets whether the chip is selected. Bind it with `v-model`. A selected chip is filled according to [activeStyle](#activestyle) and exposes `aria-pressed="true"`.

```vue
<template>
    <Chip v-model="isSelected" text="Design" />
</template>

<script setup lang="ts">
const isSelected = ref(false)
</script>
```

To use chips as a multi-select filter, keep one value per chip:

```vue
<template>
    <div class="flex flex-wrap gap-2">
        <Chip
            v-for="option in options"
            :key="option"
            :text="option"
            :modelValue="selected.includes(option)"
            @update:modelValue="toggleOption(option)"
        />
    </div>
</template>

<script setup lang="ts">
const options = ['Design', 'Frontend', 'Backend']
const selected = ref<string[]>([])

const toggleOption = (option: string) => {
    selected.value = selected.value.includes(option)
        ? selected.value.filter((item) => item !== option)
        : [...selected.value, option]
}
</script>
```

- **Type:** `boolean`
- **Default:** `false`

### activeStyle

Sets the filled style a chip takes while it is selected. It uses the `ChipActiveStyle` enum. It has no effect while the chip is not selected.

```vue
<template>
    <Chip
        v-model="isSelected"
        text="Design"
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

Adds a close button after the text. Clicking it emits `@remove` and does not change the selection. The chip is not removed by itself: handle the event to remove it from your data.

```vue
<template>
    <Chip text="Design" removable @remove="handleRemove" />
</template>
```

- **Type:** `boolean`
- **Default:** `false`
- **Emitter:** `@remove`

### disabled

Disables the chip and its close button. A disabled chip does not toggle and does not emit events.

```vue
<template>
    <Chip text="Design" disabled />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### removeAriaLabel

Sets the accessible name of the close button. It defaults to the text of `useDSConfig().actions.removeText()` followed by the chip text, for example `Remove Design`. Override it for i18n.

```vue
<template>
    <Chip text="Diseño" removable removeAriaLabel="Quitar Diseño" />
</template>
```

- **Type:** `string`

## Accessibility

The chip is a `<button>` with `aria-pressed`, so screen readers announce it as a toggle button and its state. It can be focused with `Tab` and toggled with `Enter` or `Space`. When `removable` is set, the close button is a separate button with its own accessible name.

## Emits

::options-table
---
options: [
    {
        value: "@update:modelValue",
        description: "Emits the new selected state (`boolean`) when the chip is toggled.",
    },
    {
        value: "@remove",
        description: "Triggers a callback when the close button is clicked, while using `removable`.",
    },
]
---
::

#### Example

```vue
<template>
    <Chip
        v-model="isSelected"
        text="Design"
        removable
        @remove="handleRemove"
    />
</template>

<script setup lang="ts">
const isSelected = ref(false)

const handleRemove = () => {
    console.log('Chip removed')
}
</script>
```
