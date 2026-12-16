## Component

::component-code
---
srcDir: 'forms/fields/ColorPickerField.vue'
model:
    swatches: update:swatches
    format: update:format
external:
    - swatches
externalTypes:
    - string[]
props:
    id: "field-id"
    label: "Label"
    helpText: "Help text example"
    helpTextPosition: "bottom"
    variant: "input"
    modelValue: "#4f46e5"
    format: "hex"
    hasAlpha: false
    hasFormatSelect: true
    hasEyeDropper: true
    swatches: ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#8b5cf6"]
    hasAddSwatch: false
    maxSwatches: 8
    placeholder: "Select a color"
    size: "md"
    responsiveSize: false
    clearable: true
    pickerPosition: "top"
    autoFlip: true
    isBoxed: true
    error: ""
    disabled: false
    readonly: false
    required: false
    showOptionalLabel: true
    transparent: false
    glowColorMode: "none"
    glowTrigger: "focus"
    glowType: "inner"
    glowOpacity: 40
    glowSize: null
items:
    variant:
        - value: input
          text: INPUT
        - value: inline
          text: INLINE
    format:
        - value: hex
          text: HEX
        - value: rgb
          text: RGB
        - value: hsl
          text: HSL
    size:
        - value: md
          text: MD
        - value: lg
          text: LG
    helpTextPosition:
        - value: top
          text: TOP
        - value: bottom
          text: BOTTOM
    pickerPosition:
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
    variant: "PickerVariant"
    format: "ColorPickerFormat"
    size: "InputSize"
    helpTextPosition: "Position"
    pickerPosition: "Position"
    glowColorMode: "GlowColorMode"
    glowTrigger: "GlowTrigger"
    glowType: "GlowType"
isPreviewContentBoxed: true
previewContentMaxWidth: 600
propsSettingsExcludedProps: ['modelValue', 'validator', 'swatches']
---
::

## Props

::props-table
---
props: [
    {
        "name": "id",
        "type": "string",
        "required": "true"
    },
    {
        "name": "label",
        "type": "string"
    },
    {
        "name": "ariaLabel",
        "type": "string"
    },
    {
        "name": "helpText",
        "type": "string"
    },
    {
        "name": "helpTextPosition",
        "type": "Position",
        "default": "Position.BOTTOM"
    },
    {
        "name": "variant",
        "type": "PickerVariant",
        "default": "PickerVariant.INPUT"
    },
    {
        "name": "modelValue",
        "type": "string | null",
        "default": "''"
    },
    {
        "name": "format",
        "type": "ColorPickerFormat",
        "default": "ColorPickerFormat.HEX"
    },
    {
        "name": "hasAlpha",
        "type": "boolean",
        "default": "false"
    },
    {
        "name": "hasFormatSelect",
        "type": "boolean",
        "default": "true"
    },
    {
        "name": "hasEyeDropper",
        "type": "boolean",
        "default": "true"
    },
    {
        "name": "swatches",
        "type": "string[]",
        "default": "[]"
    },
    {
        "name": "hasAddSwatch",
        "type": "boolean",
        "default": "false"
    },
    {
        "name": "maxSwatches",
        "type": "number | null",
        "default": "8"
    },
    {
        "name": "placeholder",
        "type": "string"
    },
    {
        "name": "size",
        "type": "InputSize",
        "default": "InputSize.MD"
    },
    {
        "name": "responsiveSize",
        "type": "boolean",
        "default": "null"
    },
    {
        "name": "clearable",
        "type": "boolean",
        "default": "true"
    },
    {
        "name": "pickerPosition",
        "type": "Position",
        "default": "Position.TOP"
    },
    {
        "name": "autoFlip",
        "type": "boolean",
        "default": "true"
    },
    {
        "name": "isBoxed",
        "type": "boolean",
        "default": "true"
    },
    {
        "name": "validator",
        "type": "(value: unknown) => string | null",
        "default": "() => null"
    },
    {
        "name": "error",
        "type": "string",
        "default": "''"
    },
    {
        "name": "disabled",
        "type": "boolean",
        "default": "false"
    },
    {
        "name": "readonly",
        "type": "boolean",
        "default": "false"
    },
    {
        "name": "required",
        "type": "boolean",
        "default": "false"
    },
    {
        "name": "showOptionalLabel",
        "type": "boolean",
        "default": "true"
    },
    {
        "name": "optionalLabel",
        "type": "string"
    },
    {
        "name": "transparent",
        "type": "boolean",
        "default": "false"
    },
    {
        "name": "glowColorMode",
        "type": "GlowColorMode",
        "default": "GlowColorMode.NONE"
    },
    {
        "name": "glowTrigger",
        "type": "GlowTrigger",
        "default": "GlowTrigger.FOCUS"
    },
    {
        "name": "glowType",
        "type": "GlowType",
        "default": "GlowType.INNER"
    },
    {
        "name": "glowOpacity",
        "type": "number",
        "default": "40"
    },
    {
        "name": "glowSize",
        "type": "number"
    },
]
---
::

## Usage

### id

Sets the `id` of the text input. The label points to it with `for`.

```vue
<template>
    <ColorPickerField id="brand-color" label="Brand color" />
</template>
```

- **Type:** `string`

### label

Sets the label above the field. In the inline variant it is a title and names the picker.

```vue
<template>
    <ColorPickerField id="color" label="Brand color" />
</template>
```

- **Type:** `string`

### ariaLabel

Sets the `aria-label` of the input when there is no `label`.

```vue
<template>
    <ColorPickerField id="color" ariaLabel="Brand color" />
</template>
```

- **Type:** `string`

### helpText

Sets the help text shown with the field. It is replaced by the error message when there is one.

```vue
<template>
    <ColorPickerField id="color" helpText="Used for buttons and links" />
</template>
```

- **Type:** `string`

### helpTextPosition

Sets whether the help text goes above or below the field, via the `Position` enum.

```vue
<template>
    <ColorPickerField id="color" helpText="Hint" :helpTextPosition="Position.TOP" />
</template>
```

- **Type:** `Position`
- **Default:** `Position.BOTTOM`

#### Options

::options-table
---
options: [
    { value: "TOP", description: "top" },
    { value: "BOTTOM", description: "bottom" },
]
---
::

### variant

Sets how the picker is shown, via the `PickerVariant` enum: an input that opens a popup, or the picker always visible on the page.

```vue
<template>
    <ColorPickerField id="color" label="Color" :variant="PickerVariant.INLINE" />
</template>
```

- **Type:** `PickerVariant`
- **Default:** `PickerVariant.INPUT`

#### Options

::options-table
---
options: [
    { value: "INPUT", description: "An input with a swatch that opens the picker in a popup." },
    { value: "INLINE", description: "The picker always visible, with no input. The label becomes a title." },
]
---
::

### modelValue

Sets the color as text, in the [format](#format) of the picker. It is read in any of the three formats (`#f00`, `#ff0000`, `rgb(255, 0, 0)`, `hsl(0, 100%, 50%)`...), and an empty string means no color. Bind it with `v-model`. Without [hasAlpha](#hasalpha) the alpha of the value is ignored.

```vue
<template>
    <ColorPickerField id="color" v-model="color" />
</template>
```

- **Type:** `string | null`
- **Default:** `''`

### format

Sets how the color is written, both in the value and in the inputs of the panel, via the `ColorPickerFormat` enum. When the person changes it with the format select, the value is rewritten in the new format and `update:format` is emitted, so you can keep it with `v-model:format`.

```vue
<template>
    <ColorPickerField id="color" v-model="color" v-model:format="format" />
</template>
```

- **Type:** `ColorPickerFormat`
- **Default:** `ColorPickerFormat.HEX`

#### Options

::options-table
---
options: [
    { value: "HEX", description: "hex: `#rrggbb`, or `#rrggbbaa` when the color is not opaque." },
    { value: "RGB", description: "rgb: `rgb(r, g, b)`, or `rgba(r, g, b, a)` when the color is not opaque." },
    { value: "HSL", description: "hsl: `hsl(h, s%, l%)`, or `hsla(h, s%, l%, a)` when the color is not opaque." },
]
---
::

### hasAlpha

Adds the opacity slider and input. The value then includes the alpha when the color is not opaque (`#ff000080`, `rgba(255, 0, 0, 0.5)`). Without it every color is opaque and any alpha in the value is dropped.

```vue
<template>
    <ColorPickerField id="color" v-model="color" :hasAlpha="true" />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### hasFormatSelect

Shows the select that switches the inputs of the panel between hex, rgb and hsl. Hide it to keep the format fixed to [format](#format).

```vue
<template>
    <ColorPickerField id="color" v-model="color" :hasFormatSelect="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### hasEyeDropper

Shows a button to pick a color from anywhere on the screen. It uses the browser [EyeDropper API](https://developer.mozilla.org/en-US/docs/Web/API/EyeDropper_API), so the button only appears in browsers that support it (Chromium based ones).

```vue
<template>
    <ColorPickerField id="color" v-model="color" :hasEyeDropper="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### swatches

Sets a list of ready-made colors shown below the inputs. Each one is a button, and the one that matches the value is marked. Anything that is not a color is skipped. Bind it with `v-model:swatches` to let [hasAddSwatch](#hasaddswatch) add colors to it.

```vue
<template>
    <ColorPickerField id="color" v-model="color" v-model:swatches="palette" />
</template>
```

- **Type:** `string[]`
- **Default:** `[]`

### hasAddSwatch

Adds a button at the end of the swatches to save the current color. The picker emits [@update:swatches](#emits) with the new list, so bind [swatches](#swatches) with `v-model:swatches` and the color is added to it. The button is disabled while there is no color or the color is already a swatch, so the list never repeats. The new swatch is written in the current [format](#format).

```vue
<template>
    <ColorPickerField id="color" v-model="color" v-model:swatches="palette" :hasAddSwatch="true" />
</template>

<script setup lang="ts">
const color = ref('#4f46e5')
const palette = ref(['#ef4444', '#22c55e', '#3b82f6'])
</script>
```

- **Type:** `boolean`
- **Default:** `false`

### maxSwatches

Sets how many swatches the list can hold. Once [swatches](#swatches) has that many, the add button of [hasAddSwatch](#hasaddswatch) is disabled. It only limits what the button adds: the list you pass in is shown as it is. It is `8` by default, and `null` removes the limit.

```vue
<template>
    <ColorPickerField id="color" v-model="color" v-model:swatches="palette" :hasAddSwatch="true" :maxSwatches="12" />
</template>
```

- **Type:** `number | null`
- **Default:** `8`

### placeholder

Sets the placeholder of the input. Falls back to `useDSConfig().colorPicker.placeholderText()`. Only applies to the `INPUT` variant.

```vue
<template>
    <ColorPickerField id="color" placeholder="Pick a color" />
</template>
```

- **Type:** `string`

### size

Sets the height of the input via the `InputSize` enum. Only applies to the `INPUT` variant.

```vue
<template>
    <ColorPickerField id="color" :size="InputSize.LG" />
</template>
```

- **Type:** `InputSize`
- **Default:** `InputSize.MD`

#### Options

::options-table
---
options: [
    { value: "MD", description: "md" },
    { value: "LG", description: "lg" },
]
---
::

### responsiveSize

Makes the field taller on mobile so it is easier to tap. When `size` is `InputSize.MD`, it is `InputSize.LG` below the `lg` breakpoint and `InputSize.MD` from `lg` up. Other sizes do not change.

```vue
<template>
    <ColorPickerField id="color" :responsiveSize="true" />
</template>
```

When the prop is not set, it follows `forms.responsiveSize` of the DS config, which is `false` by default. Pass `false` to keep a single field at its own size on mobile even when the config turns it on for the whole project. See [Configuration](/docs/getting-started/configuration).

- **Type:** `boolean`
- **Default:** `null` (follows `forms.responsiveSize` of the DS config, `false` by default)

### clearable

Shows a button to clear the value while there is one. Clearing emits an empty string.

```vue
<template>
    <ColorPickerField id="color" :clearable="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### pickerPosition

Sets whether the popup opens below or above the input, via the `Position` enum.

```vue
<template>
    <ColorPickerField id="color" :pickerPosition="Position.BOTTOM" />
</template>
```

- **Type:** `Position`
- **Default:** `Position.TOP`

#### Options

::options-table
---
options: [
    { value: "TOP", description: "top" },
    { value: "BOTTOM", description: "bottom" },
]
---
::

### autoFlip

Moves the popup to the other side when it does not fit in the window. If it would be cut off at the bottom or the top edge of the screen and there is more room on the other side, it opens there instead. The position is checked when it opens, and `pickerPosition` is only the starting point. Set it to `false` to always keep the position as given.

```vue
<template>
    <ColorPickerField id="color" :autoFlip="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### isBoxed

Wraps the inline picker in a bordered box with padding. It only applies to the `INLINE` variant: the popup always has its box.

```vue
<template>
    <ColorPickerField id="color" v-model="color" :variant="PickerVariant.INLINE" :isBoxed="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### validator

Validates the value and returns an error message, or `null`. It runs only when the field is [required](#required), whenever the value changes and when the popup closes.

```vue
<template>
    <ColorPickerField id="color" required :validator="validateField" />
</template>
```

- **Type:** `(value: unknown) => string | null`
- **Default:** `() => null`

### error (v-model:error)

Sets the error message of the field. This prop is bindable via `v-model:error`, allowing two-way syncing of the validation state.

```vue
<template>
    <ColorPickerField id="color" v-model:error="error" />
</template>
```

- **Type:** `string`
- **Default:** `''`

### disabled

Disables the field and the picker.

```vue
<template>
    <ColorPickerField id="color" v-model="color" :disabled="true" />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### readonly

Shows the value without letting the person change it. The popup does not open, and an inline picker is shown but cannot be changed.

```vue
<template>
    <ColorPickerField id="color" v-model="color" :readonly="true" />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### required

Marks the field as required: hides the optional label and enables the [validator](#validator).

```vue
<template>
    <ColorPickerField id="color" label="Color" :required="true" />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### showOptionalLabel

Shows the optional text next to the label when the field is not required.

```vue
<template>
    <ColorPickerField id="color" label="Color" :showOptionalLabel="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### optionalLabel

Sets the optional text. Falls back to `useDSConfig().forms.optionalLabelText()`.

```vue
<template>
    <ColorPickerField id="color" label="Color" optionalLabel="(opcional)" />
</template>
```

- **Type:** `string`

### transparent

Removes the background of the input.

```vue
<template>
    <ColorPickerField id="color" :transparent="true" />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### glowColorMode

Draws a glow around the input box only. The label and the help text do not glow. It is shown in light mode, dark mode, both or none, and it uses the `GlowColorMode` enum. It is `GlowColorMode.NONE` by default, so the field has no glow until you turn it on.

The glow uses the brand color and turns to the error color when the field has an error.

```vue
<template>
    <ColorPickerField id="color" :glowColorMode="GlowColorMode.DARK" />
</template>
```

- **Type:** `GlowColorMode`
- **Default:** `GlowColorMode.NONE` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

#### Options

::options-table
---
options: [
    { value: "NONE", description: "No glow." },
    { value: "BOTH", description: "Glow in light and dark mode." },
    { value: "LIGHT", description: "Glow in light mode only." },
    { value: "DARK", description: "Glow in dark mode only." },
]
---
::

### glowTrigger

Sets when the glow appears. It uses the `GlowTrigger` enum and works together with `glowColorMode`, which decides in which theme the glow shows. It is `GlowTrigger.FOCUS` by default.

```vue
<template>
    <ColorPickerField id="color" :glowColorMode="GlowColorMode.BOTH" :glowTrigger="GlowTrigger.ALWAYS" />
</template>
```

- **Type:** `GlowTrigger`
- **Default:** `GlowTrigger.FOCUS` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

#### Options

::options-table
---
options: [
    { value: "ALWAYS", description: "Always visible." },
    { value: "HOVER", description: "On hover." },
    { value: "FOCUS", description: "While focused." },
    { value: "HOVER_FOCUS", description: "On hover and while focused." },
]
---
::

### glowType

Sets whether the glow is drawn outside the box or along its inside edge, via the `GlowType` enum. It is `GlowType.INNER` by default.

```vue
<template>
    <ColorPickerField id="color" :glowColorMode="GlowColorMode.BOTH" :glowType="GlowType.OUTER" />
</template>
```

- **Type:** `GlowType`
- **Default:** `GlowType.INNER` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

#### Options

::options-table
---
options: [
    { value: "OUTER", description: "Glow outside the box." },
    { value: "INNER", description: "Glow inside the box." },
]
---
::

### glowOpacity

Sets how strong the glow is, from `0` (invisible) to `100` (full color). The default is `40`. Values move in steps of 5, so `42` is rounded to `40`. It has no effect while `glowColorMode` is `GlowColorMode.NONE`.

```vue
<template>
    <ColorPickerField id="color" :glowColorMode="GlowColorMode.BOTH" :glowOpacity="30" />
</template>
```

- **Type:** `number`
- **Default:** `40` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

### glowSize

Sets how far the glow spreads, in pixels. It is `null` by default, so the field keeps the size of its own `size`. Values move in steps of 2 from `0` to `64`, so `13` is rounded to `14`. It has no effect while `glowColorMode` is `GlowColorMode.NONE`.

```vue
<template>
    <ColorPickerField id="color" :glowColorMode="GlowColorMode.BOTH" :glowSize="32" />
</template>
```

- **Type:** `number`
- **Default:** `null` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

## Accessibility

In the `INPUT` variant the swatch is a button with `aria-haspopup="dialog"` and `aria-expanded`, and the text input accepts a typed color: it is applied when the input loses focus or on `Enter`, and anything that is not a color goes back to the current value. Focus moves into the picker when it opens and returns to the input when it closes.

The area of the picker and its sliders are `role="slider"` controls with their own `aria-label`, taken from `useDSConfig().colorPicker`. Give the field a `label`, or an `ariaLabel` when it has none.

::options-table
---
options: [
    { value: "ArrowDown", description: "Opens the picker from the input." },
    { value: "Enter", description: "Applies the color typed in the input." },
    { value: "Escape", description: "Closes the picker and returns the focus to the input." },
]
---
::

Inside the picker, the arrow keys move the area thumb by 1 (`Shift` + arrow by 10) and change the value of a slider. See the [ColorPicker accessibility notes](/docs/components/color-picker#accessibility) for the full list.

## Emits

::options-table
---
options: [
    { value: "@update:modelValue", description: "Emitted with the new color as text, in the current format, while the person picks or types it. Clearing emits an empty string." },
    { value: "@update:format", description: "Emitted with the new `ColorPickerFormat` when it is changed from the format select." },
    { value: "@update:swatches", description: "Emitted with the list of swatches plus the current color, in the current format, when the add button is clicked. Needs [hasAddSwatch](#hasaddswatch)." },
    { value: "@change-end", description: "Emitted with the color as text when a pick ends: when the area or a slider is released, a swatch is chosen, the eye dropper picks a color or a key moves the area." },
    { value: "@update:error", description: "Emitted with the validation message, or an empty string, when the validator runs." },
]
---
::

#### Example

```vue
<template>
    <ColorPickerField v-model="color" v-model:format="format" id="color" @change-end="handleChangeEnd" />
</template>

<script setup lang="ts">
const color = ref('#4f46e5')
const format = ref(ColorPickerFormat.HEX)

const handleChangeEnd = (value: string) => {
    console.log('Final color', value)
}
</script>
```

## Methods

::options-table
---
options: [
    { value: "open()", description: "Opens the popup. Does nothing when the field is disabled, readonly or inline." },
    { value: "close()", description: "Closes the popup and returns the focus to the input." },
]
---
::
