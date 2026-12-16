## Component

::component-code
---
srcDir: 'color-pickers/ColorPicker.vue'
model:
    swatches: update:swatches
    format: update:format
external:
    - swatches
externalTypes:
    - string[]
props:
    modelValue: "#4f46e5"
    format: "hex"
    hasAlpha: false
    hasFormatSelect: true
    hasEyeDropper: true
    swatches: ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#8b5cf6"]
    hasAddSwatch: false
    maxSwatches: 8
    isBoxed: true
    disabled: false
    readonly: false
    ariaLabel: "Choose a color"
items:
    format:
        - value: hex
          text: HEX
        - value: rgb
          text: RGB
        - value: hsl
          text: HSL
enums:
    format: "ColorPickerFormat"
propsSettingsExcludedProps: ["modelValue", "swatches"]
---
::

## Props

::props-table
---
props: [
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
        "name": "isBoxed",
        "type": "boolean",
        "default": "true"
    },
    {
        "name": "ariaLabel",
        "type": "string"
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
]
---
::

## Usage

### modelValue

Sets the color as text, in the [format](#format) of the picker. It is read in any of the three formats (`#f00`, `#ff0000`, `rgb(255, 0, 0)`, `hsl(0, 100%, 50%)`...), and an empty string means no color. Bind it with `v-model`. Without [hasAlpha](#hasalpha) the alpha of the value is ignored.

```vue
<template>
    <ColorPicker v-model="color" />
</template>
```

- **Type:** `string | null`
- **Default:** `''`

### format

Sets how the color is written, both in the value and in the inputs of the panel, via the `ColorPickerFormat` enum. When the person changes it with the format select, the value is rewritten in the new format and `update:format` is emitted, so you can keep it with `v-model:format`.

```vue
<template>
    <ColorPicker v-model="color" v-model:format="format" />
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
    <ColorPicker v-model="color" :hasAlpha="true" />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### hasFormatSelect

Shows the select that switches the inputs of the panel between hex, rgb and hsl. Hide it to keep the format fixed to [format](#format).

```vue
<template>
    <ColorPicker v-model="color" :hasFormatSelect="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### hasEyeDropper

Shows a button to pick a color from anywhere on the screen. It uses the browser [EyeDropper API](https://developer.mozilla.org/en-US/docs/Web/API/EyeDropper_API), so the button only appears in browsers that support it (Chromium based ones).

```vue
<template>
    <ColorPicker v-model="color" :hasEyeDropper="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### swatches

Sets a list of ready-made colors shown below the inputs. Each one is a button, and the one that matches the value is marked. Anything that is not a color is skipped. Bind it with `v-model:swatches` to let [hasAddSwatch](#hasaddswatch) add colors to it.

```vue
<template>
    <ColorPicker v-model="color" v-model:swatches="palette" />
</template>
```

- **Type:** `string[]`
- **Default:** `[]`

### hasAddSwatch

Adds a button at the end of the swatches to save the current color. The picker emits [@update:swatches](#emits) with the new list, so bind [swatches](#swatches) with `v-model:swatches` and the color is added to it. The button is disabled while there is no color or the color is already a swatch, so the list never repeats. The new swatch is written in the current [format](#format).

```vue
<template>
    <ColorPicker v-model="color" v-model:swatches="palette" :hasAddSwatch="true" />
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
    <ColorPicker v-model="color" v-model:swatches="palette" :hasAddSwatch="true" :maxSwatches="12" />
</template>
```

- **Type:** `number | null`
- **Default:** `8`

### isBoxed

Wraps the picker in a bordered box with padding. Set it to `false` to place it inside a container of your own.

```vue
<template>
    <ColorPicker v-model="color" :isBoxed="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### ariaLabel

Sets the `aria-label` of the group that holds the picker.

```vue
<template>
    <ColorPicker v-model="color" ariaLabel="Brand color" />
</template>
```

- **Type:** `string`

### disabled

Disables every control of the picker and dims it.

```vue
<template>
    <ColorPicker v-model="color" :disabled="true" />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### readonly

Shows the color without letting the person change it.

```vue
<template>
    <ColorPicker v-model="color" :readonly="true" />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

## Accessibility

The picker is a `role="group"`: give it an `ariaLabel`. The color area, the hue slider and the opacity slider are `role="slider"` controls whose labels come from `useDSConfig().colorPicker`, and the format select, the eye dropper and each input have their own label.

::options-table
---
options: [
    { value: "ArrowLeft / ArrowRight", description: "In the area, lowers or raises the saturation by 1 (`Shift` for 10). In a slider, lowers or raises the value." },
    { value: "ArrowDown / ArrowUp", description: "In the area, lowers or raises the brightness by 1 (`Shift` for 10). In a slider, lowers or raises the value." },
    { value: "PageUp / PageDown", description: "In a slider, changes the value by 10 steps." },
    { value: "Home / End", description: "In a slider, goes to the minimum or the maximum." },
]
---
::

## Emits

::options-table
---
options: [
    { value: "@update:modelValue", description: "Emitted with the new color as text, in the current format, while a control changes it." },
    { value: "@update:format", description: "Emitted with the new `ColorPickerFormat` when it is changed from the format select." },
    { value: "@update:swatches", description: "Emitted with the list of swatches plus the current color, in the current format, when the add button is clicked. Needs [hasAddSwatch](#hasaddswatch)." },
    { value: "@change-end", description: "Emitted with the color as text when a pick ends: when the area or a slider is released, a swatch is chosen, the eye dropper picks a color or a key moves the area." },
]
---
::

#### Example

```vue
<template>
    <ColorPicker v-model="color" v-model:format="format" @change-end="handleChangeEnd" />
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
    { value: "focus()", description: "Moves the focus to the thumb of the color area." },
]
---
::
