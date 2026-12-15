## Component

::component-code
---
srcDir: 'dropdowns/DropdownSelect.vue'
props: 
    id: ""
    options:
        - id: "section-basic"
          sectionTitle: true
          text: "Basic options"
          value: "section-basic"
          icon: "mdi:shape-outline"
        - id: "item-1"
          text: "Item 1"
          value: "item-1"
          icon: "mdi:spa-outline"
        - id: "item-2"
          text: "Item 2"
          value: "item-2"
          icon: "mdi:chat-outline"
        - id: "item-3"
          text: "Item 3"
          value: "item-3"
          icon: "mdi:gift-outline"
        - id: "item-4"
          text: "Item 4 (disabled)"
          value: "item-4"
          icon: "mdi:lock-outline"
          disabled: true
    placeholder: "Select an option"
    type: "text"
    size: "md"
    responsiveSize: false
    activeStyle: "check"
    modelValue: "item-1"
    dropdownPosition: "bottom"
    autoFlip: true
    selectBoxClass: "bg-background-container-surface"
    filterable: false
    searchFieldPlaceholder: "Search..."
    noResultsFoundText: "No results found"
    disabled: false
    readonly: false
    hasSeparator: false
    multiple: false
    allowDeselect: false
    isLoading: false
    loadingText: "Loading options..."
    clearSelectionAriaLabel: "Clear selection"
    shouldTeleport: false
    teleportTo: "body"
    virtualized: false
items:
    size:
        - value: lg
          text: LG
        - value: md
          text: MD
    activeStyle:
        - value: check
          text: CHECK
        - value: fill
          text: FILL
    dropdownPosition:
        - value: top
          text: TOP
        - value: bottom
          text: BOTTOM
    type:
        - value: text
          text: TEXT
        - value: icon
          text: ICON
        - value: user
          text: USER
        - value: image
          text: IMAGE
external:
    - options
externalTypes:
    - SelectOption[]
enums:
    size: "SelectSize"
    activeStyle: "SelectActiveStyle"
    dropdownPosition: "DropdownPosition"
    type: "SelectType"
propsSettingsExcludedProps: ['options']
---
::


## Props

::props-table
---
props: [
    {
        "name": "id",
        "type": "string",
    },
    {
        "name": "options",
        "default": "An example array",
        "type": "SelectOption[]",
    },
    {
        "name": "placeholder",
        "default": "Select an option",
        "type": "string",
    },
    {
        "name": "type",
        "default": "SelectType.TEXT",
        "type": "SelectType",
    },
    {
        "name": "size",
        "default": "SelectSize.MD",
        "type": "SelectSize",
    },
    {
        "name": "responsiveSize",
        "default": "null",
        "type": "boolean",
    },
    {
        "name": "activeStyle",
        "default": "SelectActiveStyle.CHECK",
        "type": "SelectActiveStyle",
    },
    {
        "name": "modelValue",
        "default": null,
        "type": "string | number | (string | number)[] | null",
    },
    {
        "name": "dropdownPosition",
        "default": "DropdownPosition.BOTTOM",
        "type": "DropdownPosition",
    },
    {
        "name": "autoFlip",
        "default": "true",
        "type": "boolean"
    },
    {
        "name": "selectBoxClass",
        "type": "string",
    },
    {
        "name": "filterable",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "searchFieldPlaceholder",
        "default": "Search...",
        "type": "string",
    },
    {
        "name": "noResultsFoundText",
        "default": "No results found",
        "type": "string",
    },
    {
        "name": "disabled",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "readonly",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "hasSeparator",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "multiple",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "allowDeselect",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "isLoading",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "loadingText",
        "default": "'Loading options...'",
        "type": "string",
    },
    {
        "name": "spinnerVariant",
        "default": "null",
        "type": "SpinnerVariant | null",
    },
    {
        "name": "spinnerUseOpacity",
        "default": "null",
        "type": "boolean | null",
    },
    {
        "name": "clearSelectionAriaLabel",
        "default": "'Clear selection'",
        "type": "string",
    },
    {
        "name": "shouldTeleport",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "teleportTo",
        "default": "'body'",
        "type": "string",
    },
    {
        "name": "virtualized",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "virtualItemHeight",
        "default": "null",
        "type": "number | null",
    },
]
---
::

## Usage
### id
Sets an id for the component.

```vue
<template>
    <DropdownSelect
        id=""
    />
</template>
```

- **Type:** `string`

### options
Sets the options for the component.

You can add non-interactive section headers by setting `sectionTitle: true` on an option.

```vue
<template>
    <DropdownSelect
        :options="exampleOptions"
    />
</template>

<script setup lang="ts">
const exampleOptions = ref<SelectOption[]>([
    {
        sectionTitle: true,
        text: "Basic options",
        value: "section-basic",
        icon: "mdi:shape-outline",
    },
    {
        text: "Item 1",
        value: "item-1",
    },
    {
        text: "Item 2",
        value: "item-2",
    },
    {
        text: "Item 3",
        value: "item-3",
    },
])
</script>
```

- **Type:** `SelectOption[]`
- **Default:** `'An example array'`

#### TypeScript interface
```ts
interface SelectOption {
    id?: string | number
    value: string | number
    sectionTitle?: boolean
    text?: string
    icon?: string
    userDisplayName?: string
    userProfileImg?: string
    imgUrl?: string
    alt?: string
    helpText?: string
    to?: string
    isExternal?: boolean
    disabled?: boolean
}
```

### placeholder
Sets the placeholder text for the select. This text appears when no option is selected.

```vue
<template>
    <DropdownSelect
        placeholder="Select an option"
    />
</template>
```

- **Type:** `string`
- **Default:** `'Select an option'`

### type
Sets the type of the select. Uses the `SelectType` enum.

```vue
<template>
    <DropdownSelect
        type="SelectType.TEXT"
    />
</template>
```

- **Type:** `SelectType`
- **Default:** `SelectType.TEXT`

#### Options
::options-table
---
options: [
    {
        value: "TEXT",
        description: "Uses the following keys from the options array: text, value",
    },
    {
        value: "ICON",
        description: "Uses the following keys from the options array: text, value, icon",
    },
    {
        value: "USER",
        description: "Uses the following keys from the options array: userDisplayName, userProfileImg, value",
    },
    {
        value: "IMAGE",
        description: "Uses the following keys from the options array: text, value, imgUrl, alt",
    },
]
---
::

### size
Sets the size of the select. Uses the `SelectSize` enum.

```vue
<template>
    <DropdownSelect
        size="SelectSize.LG"
    />
</template>
```

- **Type:** `SelectSize`
- **Default:** `SelectSize.MD`

#### Options
::options-table
---
options: [
    {
        value: "MD",
        description: "Medium size",
    },
    {
        value: "LG",
        description: "Large size",
    },
]
---
::

### responsiveSize

Makes the select taller on mobile so it is easier to tap. When `size` is `SelectSize.MD`, it is `SelectSize.LG` below the `lg` breakpoint and `SelectSize.MD` from `lg` up. Other sizes do not change.

```vue
<template>
    <DropdownSelect :responsiveSize="true" />
</template>
```

When the prop is not set, it follows `forms.responsiveSize` of the DS config, which is `false` by default. Pass `false` to keep a single select at its own size on mobile even when the config turns it on for the whole project. See [Configuration](/docs/getting-started/configuration).

- **Type:** `boolean`
- **Default:** `null` (follows `forms.responsiveSize` of the DS config, `false` by default)

### activeStyle
Sets the active style of the select. Uses the `SelectActiveStyle` enum.

```vue
<template>
    <DropdownSelect
        activeStyle="SelectActiveStyle.FILL"
    />
</template>
```

- **Type:** `SelectActiveStyle`
- **Default:** `SelectActiveStyle.CHECK`

#### Options
::options-table
---
options: [
    {
        value: "CHECK",
        description: "Check style",
    },
    {
        value: "FILL",
        description: "Fill style",
    },
]
---
::

### modelValue
Sets the model value of the select. 

```vue
<template>
    <DropdownSelect
        :modelValue="selectedValue"
    />
</template>

<script setup lang="ts">
const selectedValue = ref("item-1")
</script>
```

- **Type:** `string | number | (string | number)[] | null`
- **Default:** `null`

### dropdownPosition
Sets the position of the dropdown. It is usefull to avoid dropdown menu overflow when reaching the container limit. Uses the `DropdownPosition` enum

```vue
<template>
    <DropdownSelect
        dropdownPosition="DropdownPosition.TOP"
    />
</template>
```

- **Type:** `DropdownPosition`
- **Default:** `DropdownPosition.BOTTOM`

#### Options
::options-table
---
options: [
    {
        value: "TOP",
        description: "Top position",
    },
    {
        value: "BOTTOM",
        description: "Bottom position",
    },
]
---
::

### autoFlip

Moves the dropdown to the other side when it does not fit in the window. If it would be cut off at the bottom or the top edge of the screen and there is more room on the other side, it opens there instead. The position is checked when it opens, and `dropdownPosition` is only the starting point. Set it to `false` to always keep the position as given.

```vue
<template>
    <DropdownSelect id="select" :options="options" :autoFlip="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### selectBoxClass
Sets the class of the select box. Customizes and overrides the select box styles.

```vue
<template>
    <DropdownSelect
        selectBoxClass="bg-background-container-surface"
    />
</template>
```

- **Type:** `string`

### filterable
Enables or disables filterable dropdown items. Those items can be filtered using a search field that appear on top of the list items.

```vue
<template>
    <DropdownSelect
        filterable
    />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### searchFieldPlaceholder
Sets the placeholder text for the filtered DropdownSelect search field. It requires the prop `filterable` to be true helpful.

```vue
<template>
    <DropdownSelect
        filterable
        searchFieldPlaceholder="Search..."
    />
</template>
```

- **Type:** `string`
- **Default:** `'Search...'`

### noResultsFoundText
Sets the text to display when there are no results found while filtering. It requires the prop `filterable` to be true helpful.

```vue
<template>
    <DropdownSelect
        filterable
        noResultsFoundText="No results found"
    />
</template>
```

- **Type:** `string`
- **Default:** `'No results found'`

### disabled
Enables or disables the select. 

```vue
<template>
    <DropdownSelect
        disabled
    />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### readonly

Sets the readonly state. The value is still displayed but the user cannot change it.

```vue
<template>
    <DropdownSelect readonly />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### hasSeparator
Shows or hides the separator between the dropdown menu items. 

```vue
<template>
    <DropdownSelect
        hasSeparator
    />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### multiple
Allows multiple selection of items. This requires the `modelValue` to be an array.

```vue
<template>
    <DropdownSelect
        multiple
    />
</template>
```

- **Type:** `boolean`
- **Default:** `false`


### allowDeselect
Allows the user to deselect items. Can be used with single and multiple selections.

```vue
<template>
    <DropdownSelect
        allowDeselect
    />
</template>
```

### isLoading
Shows a loading state for the select box and dropdown.

```vue
<template>
    <DropdownSelect
        isLoading
    />
</template>
```

### loadingText
Sets the text to display while the select box is loading. It requires the `isLoading` prop in order to be useful. 

```vue
<template>
    <DropdownSelect
        isLoading
        loadingText="Loading options..."
    />
</template>
```

- **Type:** `string`
- **Default:** `'Loading options...'`

### spinnerVariant

Sets the spinner shown while loading, using the `SpinnerVariant` enum. When it is not set, it follows `spinner.variant` of the DS config. See [Spinner options](/docs/getting-started/configuration#spinner-options).

```vue
<template>
    <DropdownSelect :options="options" :isLoading="true" :spinnerVariant="SpinnerVariant.DOTS_3_BOUNCE" />
</template>
```

- **Type:** `SpinnerVariant | null`
- **Default:** `null` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

### spinnerUseOpacity

Sets whether the spinner keeps the opacity of the variants that draw part of their shape with it. When it is not set, it follows `spinner.useOpacity` of the DS config.

```vue
<template>
    <DropdownSelect :options="options" :isLoading="true" :spinnerUseOpacity="false" />
</template>
```

- **Type:** `boolean | null`
- **Default:** `null` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

### clearSelectionAriaLabel
The `clearSelectionAriaLabel` prop sets the accessible label for the clear selection button. Override it for i18n.

```vue
<template>
    <DropdownSelect
        clearSelectionAriaLabel="Borrar seleccion"
    />
</template>
```

- **Type:** `string`
- **Default:** `'Clear selection'`

### shouldTeleport
Teleports the dropdown panel to `teleportTo` (`body` by default) instead of rendering it as an absolutely-positioned descendant of the select box. Enable this when the select is used inside a container with `overflow-hidden`/`overflow-auto` (such as `Table`), otherwise the dropdown panel gets clipped by that ancestor.

```vue
<template>
    <DropdownSelect
        shouldTeleport
    />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### teleportTo
Sets the teleport target selector used when `shouldTeleport` is `true`.

```vue
<template>
    <DropdownSelect
        shouldTeleport
        teleportTo="body"
    />
</template>
```

- **Type:** `string`
- **Default:** `'body'`

### virtualized
Renders only the options near the scroll position instead of all of them. Use it when the list has thousands of options, where rendering every row makes the list slow to open and to filter. It is `false` by default.

All the rows must have the same height. A row with `helpText` or other content taller than `virtualItemHeight` is cut to that height, and the section titles also take the row height. Arrow Up, Arrow Down, Home and End move through all the options, also the ones that are not rendered yet.

```vue
<template>
    <DropdownSelect
        virtualized
        :options="countries"
    />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### virtualItemHeight
Sets the height in pixels of every row when `virtualized` is `true`. When it is `null`, the height follows the size: `36` for `SelectSize.MD` and `44` for `SelectSize.LG` or when the responsive size is on. Set it when the rows are taller, for example with `helpText`.

```vue
<template>
    <DropdownSelect
        virtualized
        :virtualItemHeight="48"
        :options="countries"
    />
</template>
```

- **Type:** `number | null`
- **Default:** `null`

