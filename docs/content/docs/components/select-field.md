
## Component

::component-code
---
srcDir: 'forms/fields/SelectField.vue'
props: 
    id: "field-id"
    label: "Label"
    placeholder: "Select an option"
    helpText: "Help text example"
    helpTextPosition: "bottom"
    required: false
    showOptionalLabel: true
    optionalLabel: null
    options: 
        - value: 1
          text: Option 1
        - value: 2
          text: Option 2
        - value: 3
          text: Option 3
    modelValue: ""
    validator: null
    error: ""
    type: "text"
    size: "md"
    responsiveSize: false
    activeStyle: "check"
    dropdownPosition: "bottom"
    autoFlip: true
    filterable: false
    searchFieldPlaceholder: "Search..."
    noResultsFoundText: "No results found"
    disabled: false
    readonly: false
    hasSeparator: false
    multiple: false
    hasBadgeStack: false
    allowDeselect: false
    showLoadingState: true
    isLoading: false
    loadingText: "Loading options..."
    loadingOptionsPlaceholder: "Options are being loaded"
    selectBoxClass: ""
    transparent: false
    shouldTeleport: false
    teleportTo: "body"
    virtualized: false
    glowColorMode: "none"
    glowTrigger: "focus"
    glowType: "inner"
    glowOpacity: 40
    glowSize: null
items:
    size: 
        - value: lg
          text: LG
        - value: md
          text: MD
    type:
        - value: text
          text: TEXT
        - value: icon
          text: ICON
        - value: user
          text: USER
        - value: image
          text: IMAGE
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
    helpTextPosition:
        - value: top
          text: TOP
        - value: bottom
          text: BOTTOM
    glowColorMode:
        - value: none
          text: NONE
        - value: both
          text: BOTH
        - value: light
          text: LIGHT
        - value: dark
          text: DARK
    glowTrigger:
        - value: always
          text: ALWAYS
        - value: hover
          text: HOVER
        - value: focus
          text: FOCUS
        - value: hoverFocus
          text: HOVER_FOCUS
    glowType:
        - value: outer
          text: OUTER
        - value: inner
          text: INNER
enums:
    glowColorMode: "GlowColorMode"
    glowTrigger: "GlowTrigger"
    glowType: "GlowType"
    size: "SelectSize"
    type: "SelectType"
    activeStyle: "SelectActiveStyle"
    dropdownPosition: "Position"
    helpTextPosition: "Position"
isPreviewContentBoxed: true
previewContentMaxWidth: 400
propsSettingsExcludedProps: ['validator','options']
---
::

## Props

::props-table
---
props: [
    {
        "name": "id",
        "required": "true",
        "type": "string",
    },
    {
        "name": "label",
        "type": "string",
    },
    {
        "name": "helpText",
        "default": "'Text'",
        "type": "string",
    },
    {
        "name": "helpTextPosition",
        "default": "Position.BOTTOM",
        "type": "Position",
    },
    {
        "name": "required",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "showOptionalLabel",
        "default": "true",
        "type": "boolean",
    },
    {
        "name": "optionalLabel",
        "type": "string",
    },
    {
        "name": "options",
        "default": "[]",
        "type": "SelectOption[]",
    },
    {
        "name": "placeholder",
        "default": "'Select an option'",
        "type": "string",
    },
    {
        "name": "modelValue",
        "default": "null",
        "type": "string | number | (string | number)[] | null",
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
        "name": "dropdownPosition",
        "default": "Position.BOTTOM",
        "type": "Position",
    },
    {
        "name": "autoFlip",
        "default": "true",
        "type": "boolean"
    },
    {
        "name": "filterable",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "searchFieldPlaceholder",
        "default": "'Search...'",
        "type": "string",
    },
    {
        "name": "noResultsFoundText",
        "default": "'No results found'",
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
        "name": "validator",
        "default": "() => null",
        "type": "function",
    },
    {
        "name": "error",
        "default": "''",
        "type": "string",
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
        "name": "hasBadgeStack",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "allowDeselect",
        "default": "false",
        "type": "boolean",
    },
    {
        "name": "showLoadingState",
        "default": "true",
        "type": "boolean",
    },
    {
        "name": "isLoading",
        "default": "true",
        "type": "boolean",
    },
    {
        "name": "loadingText",
        "default": "'Loading options...'",
        "type": "string",
    },
    {
        "name": "loadingOptionsPlaceholder",
        "default": "'Options are being loaded'",
    },
    {
        "name": "selectBoxClass",
        "type": "string",
    },
    {
        "name": "clearSelectionAriaLabel",
        "default": "'Clear selection'",
        "type": "string",
    },
    {
        "name": "transparent",
        "default": "false",
        "type": "boolean",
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
    {
        "name": "glowColorMode",
        "default": "GlowColorMode.NONE",
        "type": "GlowColorMode",
    },
    {
        "name": "glowTrigger",
        "default": "GlowTrigger.FOCUS",
        "type": "GlowTrigger",
    },
    {
        "name": "glowType",
        "default": "GlowType.INNER",
        "type": "GlowType",
    },
    {
        "name": "glowOpacity",
        "default": "40",
        "type": "number",
    },
    {
        "name": "glowSize",
        "type": "number",
    },
]
---
::

## Usage
### id 

Sets the id of the field.

```vue
<template>
    <SelectField id="field-id" />
</template>
```

- **Type:** `string`
- **Required:** `true`

### label 

Sets the label of the field.

```vue
<template>
    <SelectField label="Label text" />
</template>
```

- **Type:** `string`

### helpText 

Sets the help text of the field.

```vue
<template>
    <SelectField helpText="Help text example" />
</template>
```

- **Type:** `string`

### helpTextPosition

Sets the position of the help text relative to the field. It uses the `Position` enum.

```vue
<template>
    <SelectField helpTextPosition="top" helpText="Appears above the field" />
</template>
```

- **Type:** `Position`
- **Default:** `Position.BOTTOM`

#### Options
::options-table
---
options: [
    {
        value: "TOP",
        description: "top",
    },
    {
        value: "BOTTOM",
        description: "bottom",
    },
]
---
::

### required 

Sets whether the field is required or not.

```vue
<template>
    <SelectField required />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### showOptionalLabel

When the field is not `required`, shows an "(optional)" hint next to the label. Set to `false` to hide it. The hint text defaults to a global setting that can be overridden project-wide, and can also be overridden per field with the `optionalLabel` prop.

```vue
<template>
    <SelectField label="Country" :showOptionalLabel="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### optionalLabel

Overrides the "(optional)" hint text for this specific field, taking priority over the global default.

```vue
<template>
    <SelectField label="Country" optionalLabel="(not required)" />
</template>
```

- **Type:** `string`

### options 

Sets the options of the field. The array of options must be of type `SelectOption`.

```vue
<template>
    <SelectField :options="items" />
</template>
<script setup lang="ts">
const items: SelectOption[] = [
    {
        value: 1,
        text: 'Option 1',
    },
    {
        value: 2,
        text: 'Option 2',
    },
    {
        value: 3,
        text: 'Option 3',
    },
]
</script>
```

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
}
```

### placeholder 

Sets the placeholder text of the field.

```vue
<template>
    <SelectField placeholder="Select an option" />
</template>
```

- **Type:** `string`
- **Default:** `'Select an option'`

### modelValue 

Sets the value of the field. The value can be a string, number, or an array of strings or numbers.

```vue
<template>
    <SelectField v-model="selectedValue" />
</template>
<script setup lang="ts">
const selectedValue = ref<string | number | (string | number)[]>(null)
</script>
```

- **Type:** `string | number | (string | number)[] | null`
- **Default:** `null`

### type 

Sets the type of the field. It uses the `SelectType` enum.

```vue
<template>
    <SelectField 
        :type="SelectType.ICON" 
        :options="items"
    />
</template>
<script setup lang="ts">
const items: SelectOption[] = [
    {
        value: 'home',
        text: 'Home',
        icon: 'mdi:home-outline',
    },
    {
        value: 'settings',
        text: 'Settings',
        icon: 'mdi:cog-outline',
    },
    {
        value: 'profile',
        text: 'Profile',
        icon: 'mdi:account-outline',
    },
]
</script>
```

- **Type:** `SelectType`
- **Default:** `SelectType.TEXT`

#### Options
::options-table
---
options: [
    {
        value: "TEXT",
        description: "Displays a select with text options",
    },
    {
        value: "ICON",
        description: "Displays a select with icon and text options",
    },
    {
        value: "USER",
        description: "Displays a select with user avatar and username options",
    },
    {
        value: "IMAGE",
        description: "Displays a select with image and text options",
    },
]

---
::

### size

Sets the size of the select field. It uses the `SelectSize` enum.

```vue
<template>
    <SelectField :size="SelectSize.MD" />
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
        description: "md",
    },
    {
        value: "LG",
        description: "lg",
    },
]
---
::

### responsiveSize

Makes the field taller on mobile so it is easier to tap. When `size` is `SelectSize.MD`, it is `SelectSize.LG` below the `lg` breakpoint and `SelectSize.MD` from `lg` up. Other sizes do not change.

```vue
<template>
    <SelectField :responsiveSize="true" />
</template>
```

When the prop is not set, it follows `forms.responsiveSize` of the DS config, which is `false` by default. Pass `false` to keep a single field at its own size on mobile even when the config turns it on for the whole project. See [Configuration](/docs/getting-started/configuration).

- **Type:** `boolean`
- **Default:** `null` (follows `forms.responsiveSize` of the DS config, `false` by default)

### activeStyle

Sets the active style of the selected option. It uses the `SelectActiveStyle` enum.

```vue
<template>
    <SelectField :activeStyle="SelectActiveStyle.FILL" />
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
        description: "Displays a checkmark next to the selected option",
    },
    {
        value: "FILL",
        description: "Fills the background of the selected option",
    },
]
---
::

### dropdownPosition

Sets the position of the dropdown. It uses the `Position` enum.

```vue
<template>
    <SelectField :dropdownPosition="Position.TOP" />
</template>
```

- **Type:** `Position`
- **Default:** `Position.BOTTOM`

#### Options
::options-table
---
options: [
    {
        value: "TOP",
        description: "Displays the dropdown above the select field",
    },
    {
        value: "BOTTOM",
        description: "Displays the dropdown below the select field",
    },
]
---
::


### autoFlip

Moves the dropdown to the other side when it does not fit in the window. If it would be cut off at the bottom or the top edge of the screen and there is more room on the other side, it opens there instead. The position is checked when it opens, and `dropdownPosition` is only the starting point. Set it to `false` to always keep the position as given.

```vue
<template>
    <SelectField v-model="value" id="select" :options="options" :autoFlip="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### filterable

Sets whether the select field is filterable or not.

```vue
<template>
    <SelectField filterable />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### searchFieldPlaceholder

Sets the placeholder text of the search field.

```vue
<template>
    <SelectField searchFieldPlaceholder="Search..." />
</template>
```

- **Type:** `string`
- **Default:** `'Search...'`

### noResultsFoundText

Sets the text displayed when no results are found in the search.

```vue
<template>
    <SelectField noResultsFoundText="No results found" />
</template>
```

- **Type:** `string`
- **Default:** `'No results found'`

### disabled

Sets whether the select field is disabled or not.

```vue
<template>
    <SelectField disabled />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### readonly

Sets the readonly state. The value is still displayed but the user cannot change it.

```vue
<template>
    <SelectField readonly />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### validator

Sets the validator function for the field, which controls its internal validation state.

```vue
<template>
    <InputField :validator="validateField" />
</template>
```

- **Type:** `function`
- **Default:** `null`

### error (v-model:error)

Sets the error message of the field. This prop is bindable via `v-model:error`, allowing two-way syncing of the validation state.

```vue
<template>
    <SelectField v-model:error="errorMessage" />
</template>
```

- **Type:** `string`
- **Default:** `''`

### hasSeparator

Adds a separator between options in the dropdown.

```vue
<template>
    <SelectField hasSeparator />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### multiple

Enables multiple selection mode.

```vue
<template>
    <SelectField multiple />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### hasBadgeStack

Enables badge stack for multiple selected options.

```vue
<template>
    <SelectField hasBadgeStack multiple />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### allowDeselect

Allows deselecting the selected option.

```vue
<template>
    <SelectField allowDeselect />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### showLoadingState

Sets whether to show the loading state when options are being loaded.

```vue
<template>
    <SelectField showLoadingState />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### isLoading

Sets whether the options are currently being loaded.

```vue
<template>
    <SelectField :isLoading="true" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### loadingText

Sets the loading text displayed when options are being loaded.

```vue
<template>
    <SelectField loadingText="Loading options..." />
</template>
```

- **Type:** `string`
- **Default:** `'Loading options...'`

### loadingOptionsPlaceholder

Sets the placeholder text displayed when options are being loaded.

```vue
<template>
    <SelectField loadingOptionsPlaceholder="Options are being loaded" />
</template>
```

- **Type:** `string`
- **Default:** `'Options are being loaded'`

### selectBoxClass

Allows passing custom classes to the select box for additional styling.

```vue
<template>
    <SelectField selectBoxClass="custom-select-box" />
</template>
```

- **Type:** `string`

### clearSelectionAriaLabel
Sets the accessible label for the clear selection button in multi-select mode. Useful for i18n.

```vue
<template>
    <SelectField clearSelectionAriaLabel="Limpiar selección" />
</template>
```

- **Type:** `string`

### transparent

When `true`, removes the default `bg-background-field` background from the select box, making it transparent.

```vue
<template>
    <SelectField transparent />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### shouldTeleport
Teleports the dropdown panel to `teleportTo` (`body` by default) instead of rendering it as an absolutely-positioned descendant of the select box. Enable this when the field is used inside a container with `overflow-hidden`/`overflow-auto` (such as `Table`), otherwise the dropdown panel gets clipped by that ancestor.

```vue
<template>
    <SelectField
        id="field-id"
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
    <SelectField
        id="field-id"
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
    <SelectField
        id="country"
        label="Country"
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
    <SelectField
        id="country"
        label="Country"
        virtualized
        :virtualItemHeight="48"
        :options="countries"
    />
</template>
```

- **Type:** `number | null`
- **Default:** `null`

### glowColorMode

Draws a glow around the select box only. The label and the help text do not glow. It is shown in light mode, dark mode, both or none, and it uses the `GlowColorMode` enum. It is `GlowColorMode.NONE` by default, so the field has no glow until you turn it on.

The glow uses the brand color and turns to the error color when the field has an error.

```vue
<template>
    <SelectField :glowColorMode="GlowColorMode.DARK" />
</template>
```

- **Type:** `GlowColorMode`
- **Default:** `GlowColorMode.NONE` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

#### Options
::options-table
---
options: [
    {
        value: "NONE",
        description: "No glow.",
    },
    {
        value: "BOTH",
        description: "Glow in light and dark mode.",
    },
    {
        value: "LIGHT",
        description: "Glow in light mode only.",
    },
    {
        value: "DARK",
        description: "Glow in dark mode only.",
    },
]
---
::

### glowTrigger

Sets when the glow appears. It uses the `GlowTrigger` enum and works together with `glowColorMode`, which decides in which theme the glow shows. It is `GlowTrigger.FOCUS` by default.

`FOCUS` shows the glow while the field has focus. On touch screens there is no hover, so with `HOVER` the glow never shows.

```vue
<template>
    <SelectField :glowColorMode="GlowColorMode.BOTH" :glowTrigger="GlowTrigger.FOCUS" />
</template>
```

- **Type:** `GlowTrigger`
- **Default:** `GlowTrigger.FOCUS` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

#### Options
::options-table
---
options: [
    {
        value: "ALWAYS",
        description: "The glow is always visible.",
    },
    {
        value: "HOVER",
        description: "The glow shows while the pointer is over the field.",
    },
    {
        value: "FOCUS",
        description: "The glow shows while the field has focus.",
    },
    {
        value: "HOVER_FOCUS",
        description: "The glow shows on hover and on focus.",
    },
]
---
::

### glowType

Sets where the glow is drawn. It uses the `GlowType` enum and works together with `glowColorMode`. It is `GlowType.INNER` by default.

```vue
<template>
    <SelectField :glowColorMode="GlowColorMode.BOTH" :glowType="GlowType.INNER" />
</template>
```

- **Type:** `GlowType`
- **Default:** `GlowType.INNER` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

#### Options
::options-table
---
options: [
    {
        value: "OUTER",
        description: "The glow spreads around the outside of the element.",
    },
    {
        value: "INNER",
        description: "The glow is drawn inside the element, along its edges.",
    },
]
---
::

### glowOpacity

Sets how strong the glow is, from `0` (invisible) to `100` (full color). The default is `40`. Values move in steps of 5, so `42` is rounded to `40`. It has no effect while `glowColorMode` is `GlowColorMode.NONE`.

```vue
<template>
    <SelectField :glowColorMode="GlowColorMode.BOTH" :glowOpacity="30" />
</template>
```

- **Type:** `number`
- **Default:** `40` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

### glowSize

Sets how far the glow spreads, in pixels. It is `null` by default, so each component keeps its own size (for example, buttons follow their `size`). Values move in steps of 2 from `0` to `64`, so `13` is rounded to `14`. It has no effect while `glowColorMode` is `GlowColorMode.NONE`.

```vue
<template>
    <SelectField :glowColorMode="GlowColorMode.BOTH" :glowSize="32" />
</template>
```

- **Type:** `number`
- **Default:** `null` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

