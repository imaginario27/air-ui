## Component

::component-code
---
srcDir: 'timelines/Timeline.vue'
props:
    items:
        - title: "Project started"
          date: "January 2024"
          description: "Kick-off meeting with the whole team and the first design sketches."
          icon: "mdi:flag"
          status: "completed"

        - title: "First release"
          date: "March 2024"
          description: "Version 1.0 is published and the first customers start using it."
          icon: "mdi:rocket-launch"
          status: "completed"

        - title: "Growing the product"
          date: "June 2024"
          description: "New features are added based on customer feedback."
          icon: "mdi:chart-line"
          status: "current"

        - title: "Going international"
          date: "December 2024"
          description: "The product is translated and launched in new markets."
          icon: "mdi:earth"
          status: "inactive"
    size: "sm"
    hasStepperGap: true
    showLine: true
items:
    size:
        - value: xl
          text: XL
        - value: lg
          text: LG
        - value: md
          text: MD
        - value: sm
          text: SM
        - value: xs
          text: XS
external:
  - items
externalTypes:
  - TimelineItem[]
enums:
    size: "StepIndicatorSize"
propsSettingsExcludedProps: ['items']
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
        "type": "TimelineItem[]",
    },
    {
        "name": "size",
        "default": "StepIndicatorSize.SM",
        "type": "StepIndicatorSize",
    },
    {
        "name": "hasStepperGap",
        "default": "true",
        "type": "boolean",
    },
    {
        "name": "showLine",
        "default": "true",
        "type": "boolean",
    },
]
---
::

## Slots

::slots-table
---
slots: [
    {
        name: "item",
        description: "Renders custom content for an item instead of its description. It is only used when the item has no `description`, and receives the `item` and its `index`.",
    },
]
---
::

```vue
<template>
    <Timeline :items>
        <template #item="{ item }">
            <ActionButton :text="`Read more about ${item.title}`" />
        </template>
    </Timeline>
</template>
```

## Usage

### items

Sets the events of the timeline, in the order they are shown. Each item has a `title` and can have a `date`, a `description`, an `icon` and a `status`.

```vue
<template>
    <Timeline :items />
</template>

<script setup lang="ts">
const items: TimelineItem[] = [
    {
        title: 'Project started',
        date: 'January 2024',
        description: 'Kick-off meeting with the whole team.',
        icon: 'mdi:flag',
    },
    {
        title: 'First release',
        date: 'March 2024',
        description: 'Version 1.0 is published.',
        icon: 'mdi:rocket-launch',
    },
]
</script>
```

- **Type:** `TimelineItem[]`
- **Default:** `[]`

#### TypeScript Interface

```ts
interface TimelineItem {
    title: string
    date?: string // Shown above the title
    description?: string
    icon?: string // Icon of the circle. Without it the circle is empty
    status?: StepStatus // Defaults to StepStatus.NONE
}
```

### size

Sets the size of the circle and of the text next to it. It uses the `StepIndicatorSize` enum.

```vue
<template>
    <Timeline :items :size="StepIndicatorSize.LG" />
</template>
```

- **Type:** `StepIndicatorSize`
- **Default:** `StepIndicatorSize.SM`

#### Options

::options-table
---
options: [
    { value: "XS", description: "xs" },
    { value: "SM", description: "sm" },
    { value: "MD", description: "md" },
    { value: "LG", description: "lg" },
    { value: "XL", description: "xl" },
]
---
::

### hasStepperGap

Adds a small space between the circle and the line that joins it to the next item.

```vue
<template>
    <Timeline :items :hasStepperGap="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

### showLine

Shows or hides the line that joins the items.

```vue
<template>
    <Timeline :items :showLine="false" />
</template>
```

- **Type:** `boolean`
- **Default:** `true`

## Accessibility

The timeline is rendered as an ordered list (`<ol>`), so screen readers announce the number of events and the position of each one. The title of each item is a heading. The icon is decorative, so put the information that matters in the `title`, `date` and `description`.
