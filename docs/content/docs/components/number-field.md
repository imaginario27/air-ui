## Component

::component-code
---
srcDir: 'forms/fields/NumberField.vue'
props:
    id: "number-field-id"
    label: "Quantity"
    placeholder: "0"
    helpText: "Use the buttons or the arrow keys"
    helpTextPosition: "bottom"
    size: "md"
    responsiveSize: false
    modelValue: 10
    min: 0
    max: 100
    step: 1
    locale: "en-GB"
    validator: null
    error: ""
    disabled: false
    readonly: false
    required: false
    showOptionalLabel: true
    optionalLabel: null
    transparent: false
    inputClass: null
    incrementAriaLabel: null
    decrementAriaLabel: null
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
    size: "InputSize"
    glowColorMode: "GlowColorMode"
    glowTrigger: "GlowTrigger"
    glowType: "GlowType"
    helpTextPosition: "Position"
external:
  - modelValue
propsSettingsExcludedProps: ['validator', 'modelValue']
isPreviewContentBoxed: true
previewContentMaxWidth: 320
---
::

## Props

::props-table
---
props: [
    { "name": "id", "required": "true", "type": "string" },
    { "name": "label", "type": "string" },
    { "name": "ariaLabel", "type": "string" },
    { "name": "placeholder", "type": "string" },
    { "name": "helpText", "type": "string" },
    { "name": "helpTextPosition", "default": "Position.BOTTOM", "type": "Position" },
    { "name": "size", "default": "InputSize.MD", "type": "InputSize" },
    { "name": "responsiveSize", "default": "null", "type": "boolean" },
    { "name": "modelValue", "default": "null", "type": "number | null" },
    { "name": "min", "type": "number" },
    { "name": "max", "type": "number" },
    { "name": "step", "default": "1", "type": "number" },
    { "name": "locale", "default": "'en-GB'", "type": "string" },
    { "name": "formatOptions", "default": "{}", "type": "Intl.NumberFormatOptions" },
    { "name": "validator", "type": "Function" },
    { "name": "error", "default": "''", "type": "string" },
    { "name": "disabled", "default": "false", "type": "boolean" },
    { "name": "readonly", "default": "false", "type": "boolean" },
    { "name": "required", "default": "false", "type": "boolean" },
    { "name": "showOptionalLabel", "default": "true", "type": "boolean" },
    { "name": "optionalLabel", "type": "string" },
    { "name": "transparent", "default": "false", "type": "boolean" },
    { "name": "inputClass", "type": "string" },
    { "name": "incrementAriaLabel", "default": "'Increase value'", "type": "string" },
    { "name": "decrementAriaLabel", "default": "'Decrease value'", "type": "string" },
    { "name": "glowColorMode", "default": "GlowColorMode.NONE", "type": "GlowColorMode" },
    { "name": "glowTrigger", "default": "GlowTrigger.FOCUS", "type": "GlowTrigger" },
    { "name": "glowType", "default": "GlowType.INNER", "type": "GlowType" },
    { "name": "glowOpacity", "default": "40", "type": "number" },
    { "name": "glowSize", "type": "number" },
]
---
::

## Usage

### id

Sets the `id` of the `<input>`. It is required, and the `<label>` points to it.

```vue
<template>
    <NumberField id="quantity" label="Quantity" v-model="quantity" />
</template>
```

- **Type:** `string`

### label

Sets the text of the label shown above the field.

```vue
<template>
    <NumberField id="quantity" label="Quantity" v-model="quantity" />
</template>
```

- **Type:** `string`

### ariaLabel

Sets the accessible name of the input. It is only used when there is no `label`.

```vue
<template>
    <NumberField id="quantity" ariaLabel="Quantity" v-model="quantity" />
</template>
```

- **Type:** `string`

### placeholder

Sets the text shown while the field is empty.

```vue
<template>
    <NumberField id="quantity" placeholder="0" v-model="quantity" />
</template>
```

- **Type:** `string`

### helpText

Shows a hint below the field. When the field has an error, the error message replaces it.

```vue
<template>
    <NumberField id="quantity" helpText="Between 1 and 10" v-model="quantity" />
</template>
```

- **Type:** `string`

### helpTextPosition

Sets the position of the help text relative to the field. It uses the `Position` enum.

```vue
<template>
    <NumberField helpTextPosition="top" helpText="Appears above the field" />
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

### size

Sets the height of the field: `InputSize.MD` is 36px and `InputSize.LG` is 44px.

```vue
<template>
    <NumberField :size="InputSize.LG" />
</template>
```

- **Type:** `InputSize`
- **Default:** `InputSize.MD`

### responsiveSize

Makes the field taller on mobile so it is easier to tap. When `size` is `InputSize.MD`, it is `InputSize.LG` below the `lg` breakpoint and `InputSize.MD` from `lg` up. Other sizes do not change.

```vue
<template>
    <NumberField :responsiveSize="true" />
</template>
```

When the prop is not set, it follows `forms.responsiveSize` of the DS config, which is `false` by default. Pass `false` to keep a single field at its own size on mobile even when the config turns it on for the whole project. See [Configuration](/docs/getting-started/configuration).

- **Type:** `boolean`
- **Default:** `null` (follows `forms.responsiveSize` of the DS config, `false` by default)

### modelValue

The value of the field. It is a `number`, or `null` when the field is empty. It is updated when the user leaves the field, presses Enter, uses an arrow key or clicks a step button. While the user is typing, the field only keeps the text.

```vue
<template>
    <NumberField id="quantity" v-model="quantity" />
</template>

<script setup lang="ts">
const quantity = ref<number | null>(1)
</script>
```

- **Type:** `number | null`
- **Default:** `null`

### min

Sets the lowest allowed value. Typed values below it are raised to `min` when the field is committed, and the decrement button is disabled once the value reaches it.

```vue
<template>
    <NumberField id="quantity" v-model="quantity" :min="0" />
</template>
```

- **Type:** `number`

### max

Sets the highest allowed value. Typed values above it are lowered to `max` when the field is committed, and the increment button is disabled once the value reaches it.

```vue
<template>
    <NumberField id="quantity" v-model="quantity" :max="100" />
</template>
```

- **Type:** `number`

### step

Sets how much the value changes with the buttons and the `ArrowUp` and `ArrowDown` keys. It must be greater than `0`. Decimal steps are rounded to avoid floating point noise, so `0.1 + 0.2` gives `0.3`.

If the field is empty, stepping starts from `0` and the result is limited by `min` and `max`. Typed values are not forced to a multiple of `step`.

```vue
<template>
    <NumberField id="price" v-model="price" :step="0.25" />
</template>
```

- **Type:** `number`
- **Default:** `1`

### locale

Sets the locale used to format the value and to read what the user types. It follows the BCP 47 format used by `Intl.NumberFormat`. In `de-DE` the value `1234.5` is shown as `1.234,5`, and `1.234,5` is read back as `1234.5`.

Group separators typed by the user are removed, so `1,5` is read as `15` in a locale that groups with commas.

```vue
<template>
    <NumberField id="amount" v-model="amount" locale="de-DE" />
</template>
```

- **Type:** `string`
- **Default:** `'en-GB'`

### formatOptions

Passes options to `Intl.NumberFormat` to change how the value is displayed, for example to show a currency or a fixed number of decimals. The field shows up to 20 decimals unless you set `maximumFractionDigits`.

```vue
<template>
    <NumberField
        id="price"
        v-model="price"
        :formatOptions="{ style: 'currency', currency: 'EUR' }"
    />
</template>
```

The text the user types is always read as a plain number, so `1234.5` becomes `€1,234.50` with the currency format above. Avoid `style: 'percent'`, because a typed `50` is read as `50` and not as `0.5`.

- **Type:** `Intl.NumberFormatOptions`
- **Default:** `{}`

### validator

Validates the current value and updates `v-model:error`. It only runs when the field is `required`, when the user leaves the field and when the value changes.

```vue
<template>
    <NumberField
        id="quantity"
        v-model="quantity"
        v-model:error="errorMessage"
        :required="true"
        :validator="validateQuantity"
    />
</template>

<script setup lang="ts">
const quantity = ref<number | null>(null)
const errorMessage = ref('')

const validateQuantity = (value: number | null) => (value === null ? 'Enter a quantity' : null)
</script>
```

- **Type:** `(value: number | null) => string | null`

### error (v-model:error)

Sets the error message of the field. This prop is bindable via `v-model:error`, allowing two-way syncing of the validation state.

```vue
<template>
    <NumberField id="quantity" v-model="quantity" v-model:error="errorMessage" />
</template>
```

- **Type:** `string`
- **Default:** `''`

### disabled

Disables the input and the step buttons.

```vue
<template>
    <NumberField id="quantity-disabled" v-model="quantity" disabled />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### readonly

Sets the readonly state. The value is still displayed but the user cannot change it, and the step buttons are disabled.

```vue
<template>
    <NumberField readonly />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### required

Marks the field as required. The `validator` only runs when the field is required.

```vue
<template>
    <NumberField
        id="quantity-required"
        v-model="quantity"
        :required="true"
        :validator="validateField"
    />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### showOptionalLabel

When the field is not `required`, shows an "(optional)" hint next to the label. Set to `false` to hide it. The hint text defaults to a global setting that can be overridden project-wide, and can also be overridden per field with the `optionalLabel` prop.

```vue
<template>
    <NumberField label="Quantity" :showOptionalLabel="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### optionalLabel

Overrides the "(optional)" hint text for this specific field, taking priority over the global default.

```vue
<template>
    <NumberField label="Quantity" optionalLabel="(not required)" />
</template>
```

- **Type:** `string`

### transparent

When `true`, removes the default `bg-background-field` background from the field container, making it transparent.

```vue
<template>
    <NumberField transparent />
</template>
```

- **Type:** `boolean`
- **Default:** `false`

### inputClass

Applies additional CSS classes directly to the `<input>` element, appended last so they can override other classes.

```vue
<template>
    <NumberField inputClass="font-mono" />
</template>
```

- **Type:** `string`

### incrementAriaLabel

Sets the accessible name of the increment button. Falls back to `useDSConfig().forms.numberIncrementText()`. Override it for i18n.

```vue
<template>
    <NumberField id="quantity" v-model="quantity" incrementAriaLabel="Más" />
</template>
```

- **Type:** `string`
- **Default:** `'Increase value'`

### decrementAriaLabel

Sets the accessible name of the decrement button. Falls back to `useDSConfig().forms.numberDecrementText()`. Override it for i18n.

```vue
<template>
    <NumberField id="quantity" v-model="quantity" decrementAriaLabel="Menos" />
</template>
```

- **Type:** `string`
- **Default:** `'Decrease value'`

### glowColorMode

Draws a glow around the field box only. The label and the help text do not glow. It is shown in light mode, dark mode, both or none, and it uses the `GlowColorMode` enum. It is `GlowColorMode.NONE` by default, so the field has no glow until you turn it on.

The glow uses the brand color and turns to the error color when the field has an error.

```vue
<template>
    <NumberField :glowColorMode="GlowColorMode.DARK" />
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
    <NumberField :glowColorMode="GlowColorMode.BOTH" :glowTrigger="GlowTrigger.FOCUS" />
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
    <NumberField :glowColorMode="GlowColorMode.BOTH" :glowType="GlowType.INNER" />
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
    <NumberField :glowColorMode="GlowColorMode.BOTH" :glowOpacity="30" />
</template>
```

- **Type:** `number`
- **Default:** `40` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

### glowSize

Sets how far the glow spreads, in pixels. It is `null` by default, so each component keeps its own size (for example, buttons follow their `size`). Values move in steps of 2 from `0` to `64`, so `13` is rounded to `14`. It has no effect while `glowColorMode` is `GlowColorMode.NONE`.

```vue
<template>
    <NumberField :glowColorMode="GlowColorMode.BOTH" :glowSize="32" />
</template>
```

- **Type:** `number`
- **Default:** `null` (set by the DS config, see [Configuration](/docs/getting-started/configuration))

## Accessibility

- The input has `role="spinbutton"` and exposes `aria-valuenow`, `aria-valuemin` and `aria-valuemax`.
- Use `label` to name the field. When there is no visible label, set `ariaLabel`.
- The step buttons have an accessible name, which you can translate with `incrementAriaLabel` and `decrementAriaLabel`.

::options-table
---
options: [
    { value: "ArrowUp", description: "Increases the value by `step`." },
    { value: "ArrowDown", description: "Decreases the value by `step`." },
    { value: "Enter", description: "Commits the typed value." },
]
---
::

## Emits

::options-table
---
options: [
    { value: "@update:modelValue", description: "Emits the new value (`number | null`) when the field is committed." },
    { value: "@update:error", description: "Emits the message returned by `validator`, or an empty string." },
]
---
::

#### Example

```vue
<template>
    <NumberField id="quantity" v-model="quantity" @update:modelValue="handleChange" />
</template>

<script setup lang="ts">
const quantity = ref<number | null>(1)

const handleChange = (value: number | null) => {
    console.log('Quantity changed', value)
}
</script>
```
