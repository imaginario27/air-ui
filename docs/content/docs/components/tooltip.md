## Component

::component-code
---
srcDir: 'popovers/Tooltip.vue'
props:
    text: "Helpful hint"
    position: "top"
    align: "center"
    delay: 300
    autoFlip: true
    tooltipClass: ""
items:
    position:
        - value: top
          text: TOP
        - value: bottom
          text: BOTTOM
    align:
        - value: left
          text: LEFT
        - value: center
          text: CENTER
        - value: right
          text: RIGHT
slots:
    default: ""
slotComponents:
    default:
        srcDir: 'icons/Icon.vue'
        props:
            name: "mdi:information-outline"
            size: "lg"
enums:
    position: "Position"
    align: "Align"
---
::

## Props

::props-table
---
props: [
    { "name": "text", "default": "''", "type": "string" },
    { "name": "position", "default": "Position.TOP", "type": "Position" },
    { "name": "align", "default": "Align.CENTER", "type": "Align" },
    { "name": "delay", "default": "300", "type": "number" },
    { "name": "autoFlip", "default": "true", "type": "boolean" },
    { "name": "tooltipClass", "default": "''", "type": "string | string[]" },
]
---
::

## Slots

::slots-table
---
slots: [
    {
        name: "default",
        description: "Element the tooltip describes, usually an `Icon` or a short text. Its first focusable element receives `aria-describedby` while the tooltip is open. If it has none, the activator wrapper becomes focusable (`tabindex=\"0\"`) and receives it instead.",
    },
    {
        name: "content",
        description: "Custom tooltip content. Replaces the `text` prop.",
    },
]
---
::

```vue
<template>
    <Tooltip text="Your data is stored securely">
        <Icon name="mdi:information-outline" />
    </Tooltip>
</template>
```

## Usage
### text

Text shown inside the tooltip. Use the `content` slot for richer content.

- **Type:** `string`
- **Default:** `''`

### position

Side of the activator where the tooltip appears. Uses the `Position` enum.

```vue
<template>
    <Tooltip text="Hint" position="Position.BOTTOM">
        <Icon name="mdi:information-outline" />
    </Tooltip>
</template>
```

- **Type:** `Position`
- **Default:** `Position.TOP`

#### Options

::options-table
---
options: [
    { value: "TOP", description: "The tooltip appears above the activator." },
    { value: "BOTTOM", description: "The tooltip appears below the activator." },
]
---
::

### align

Horizontal alignment relative to the activator. Uses the `Align` enum.

- **Type:** `Align`
- **Default:** `Align.CENTER`

#### Options

::options-table
---
options: [
    { value: "LEFT", description: "Aligned with the left edge of the activator." },
    { value: "CENTER", description: "Centered on the activator." },
    { value: "RIGHT", description: "Aligned with the right edge of the activator." },
]
---
::

### delay

Milliseconds to wait before the tooltip appears on hover or focus. It does not apply to touch, where a tap opens it immediately.

- **Type:** `number`
- **Default:** `300`

### autoFlip

When `true`, the tooltip moves to the opposite side if it does not fit in the window. It uses the same `useAutoFlip` composable as the date and time pickers.

- **Type:** `boolean`
- **Default:** `true`

### tooltipClass

Overrides or extends the tooltip panel classes.

- **Type:** `string | string[]`
- **Default:** `''`

## Accessibility

The panel uses `role="tooltip"` and a unique `id`. While it is open, the first focusable element of the default slot gets `aria-describedby` pointing to it. If the slot has no focusable element (for example an `Icon`), the activator wrapper is made focusable with `tabindex="0"` and receives it, so the tooltip stays reachable with the keyboard.

On touch devices, which have no hover, tapping the activator toggles the tooltip immediately (`delay` does not apply) and tapping outside closes it. On pointer devices it opens on hover and on keyboard focus, closes when focus leaves, and `Escape` dismisses it. Do not put interactive content inside it: it does not receive pointer events.
