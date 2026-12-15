## Component

::component-code
---
srcDir: 'content/demos/notifications/ToastDemo.vue'
componentSource: 'docs'
props:
    title: ""
    text: "Changes saved successfully"
    type: "success"
    position: "bottom-center"
    theme: "bold"
    transition: "slide"
    autoClose: 5000
    closeButton: true
    hideProgressBar: false
    useGradientBackground: false
    showIcon: true
    icon: ""
    closeOnClick: true
    pauseOnHover: true
    toastClass: ""
    driver: "design-system"
items:
    type:
        - value: default
          text: DEFAULT
        - value: success
          text: SUCCESS
        - value: error
          text: ERROR
        - value: warning
          text: WARNING
        - value: info
          text: INFO
    position:
        - value: top-left
          text: TOP_LEFT
        - value: top-center
          text: TOP_CENTER
        - value: top-right
          text: TOP_RIGHT
        - value: bottom-left
          text: BOTTOM_LEFT
        - value: bottom-center
          text: BOTTOM_CENTER
        - value: bottom-right
          text: BOTTOM_RIGHT
    transition:
        - value: slide
          text: SLIDE
        - value: zoom
          text: ZOOM
        - value: bounce
          text: BOUNCE
        - value: flip
          text: FLIP
        - value: none
          text: NONE
    theme:
        - value: bold
          text: BOLD
        - value: soft
          text: SOFT
        - value: light
          text: LIGHT
        - value: dark
          text: DARK
    driver:
        - value: native
          text: NATIVE
        - value: design-system
          text: DESIGN_SYSTEM
enums:
    type: "ToastType"
    theme: "ToastTheme"
    transition: "ToastTransition"
    driver: "ToastDriver"
isCodePreviewEnabled: false
---
::

## Composable

### How to use

Toasts are shown with `$toast`, which AirUI provides to your app. You can get it with `useNuxtApp()` or with the `useToast` composable, which returns the same object.

```vue
<script setup lang="ts">
const toast = useToast()

const save = () => {
    toast.success('Changes saved successfully', { toastId: 'save-success' })
}
</script>
```

```vue
<script setup lang="ts">
const { $toast } = useNuxtApp()

$toast.error('Something went wrong', { toastId: 'save-error' })
</script>
```

`$toast` has the same shape as the `toast` of `vue3-toastify`, so existing calls work with either [driver](#drivers). Every call returns the `toastId` of the toast.

### Calls

::options-table
---
options: [
    { value: "$toast(content, options?)", description: "Shows a toast of type `default`, or of the type set in `options.type`." },
    { value: "$toast.success(content, options?)", description: "Shows a success toast." },
    { value: "$toast.error(content, options?)", description: "Shows an error toast." },
    { value: "$toast.warning(content, options?)", description: "Shows a warning toast." },
    { value: "$toast.info(content, options?)", description: "Shows an info toast." },
]
---
::

## Props

The options accepted by every `$toast` call. Defaults come from `useToastifyConfig()`, which both drivers share.

::props-table
---
props: [
    { "name": "content", "type": "string | VNode | Component | ((props: ToastContentProps) => VNode)" },
    { "name": "toastId", "type": "string | number" },
    { "name": "title", "type": "string" },
    { "name": "buttons", "type": "AlertButton[]" },
    { "name": "type", "default": "ToastType.DEFAULT", "type": "ToastType" },
    { "name": "autoClose", "default": "5000", "type": "number | false" },
    { "name": "position", "default": "ToastPosition.BOTTOM_CENTER", "type": "ToastPosition" },
    { "name": "theme", "default": "ToastTheme.BOLD", "type": "ToastTheme" },
    { "name": "transition", "default": "ToastTransition.SLIDE", "type": "ToastTransition" },
    { "name": "useGradientBackground", "default": "false", "type": "boolean" },
    { "name": "icon", "default": "true", "type": "boolean | string" },
    { "name": "iconMap", "default": "undefined", "type": "Partial<Record<ToastType, string>>" },
    { "name": "closeButton", "default": "true", "type": "boolean" },
    { "name": "hideProgressBar", "default": "false", "type": "boolean" },
    { "name": "closeOnClick", "default": "true", "type": "boolean" },
    { "name": "pauseOnHover", "default": "true", "type": "boolean" },
    { "name": "role", "type": "string" },
    { "name": "toastClass", "type": "string" },
    { "name": "limit", "type": "number" },
    { "name": "onOpen", "type": "() => void" },
    { "name": "onClose", "type": "() => void" },
]
---
::

## Usage

### content

The first argument of every call. Use a string for plain text, or a render function to show your own component. The function receives `closeToast` and `toastProps`.

```vue
<script setup lang="ts">
const toast = useToast()

toast.warning(
    ({ closeToast }) =>
        h(Alert, {
            type: AlertType.WARNING,
            title: 'Saved, but review it',
            hasCloseButton: true,
            onClose: closeToast,
        }),
    { autoClose: false, closeButton: false, hideProgressBar: true, icon: false },
)
</script>
```

- **Type:** `string | VNode | Component | ((props: ToastContentProps) => VNode)`

#### TypeScript Interface

```ts
interface ToastContentProps {
    closeToast: () => void
    toastProps: ToastOptions
}
```

### toastId

Identifies a toast. While a toast with the same `toastId` is visible, calling `$toast` again does not show a second one, which prevents the same error from stacking.

```vue
<script setup lang="ts">
const toast = useToast()

toast.error('Network error', { toastId: 'network-error' })
</script>
```

- **Type:** `string | number`
- **Default:** generated

### title

Adds a bold title above the content. The icon lines up with the title, or with the first line of the content when there is no title. `vue3-toastify` has no title option, so with the `native` driver the title is not shown.

```vue
<script setup lang="ts">
const toast = useToast()

toast.success('Your changes are live', { title: 'Saved' })
</script>
```

- **Type:** `string`

### buttons

Adds action buttons below the content, with the same shape as the `buttons` of an [Alert](/docs/components/alert). Buttons always go under the text, in the order of the array, and look like the buttons of an Alert: semibold text, the color of the toast type, and reduced opacity on hover. In the `BOLD` theme they take the color of the toast text so they stay readable on the filled background. A button runs its `callback` and closes the toast, which suits actions such as "Undo". Use `actionType: ButtonActionType.LINK` with `to` to navigate. `vue3-toastify` has no buttons option, so with the `native` driver they are not shown.

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('Message deleted', {
    title: 'Deleted',
    autoClose: 8000,
    buttons: [
        { text: 'Undo', callback: () => restoreMessage() },
        { text: 'View trash', actionType: ButtonActionType.LINK, to: '/trash' },
    ],
})
</script>
```

- **Type:** `AlertButton[]`

#### TypeScript Interface

```ts
interface AlertButton {
    text: string
    actionType?: ButtonActionType // ACTION (default) or LINK
    icon?: string
    iconPosition?: IconPosition
    disabled?: boolean
    to?: string // Used with LINK
    isExternal?: boolean // Opens a LINK in a new tab
    callback?: () => void
}
```

### type

Sets the type when you call `$toast` directly instead of `$toast.success`, `$toast.error`, `$toast.warning` or `$toast.info`.

```vue
<script setup lang="ts">
const toast = useToast()

toast('Heads up', { type: ToastType.INFO })
</script>
```

- **Type:** `ToastType`
- **Default:** `ToastType.DEFAULT`

#### Options

::options-table
---
options: [
    { value: "DEFAULT", description: "default" },
    { value: "SUCCESS", description: "success" },
    { value: "ERROR", description: "error" },
    { value: "WARNING", description: "warning" },
    { value: "INFO", description: "info" },
]
---
::

### autoClose

Sets how many milliseconds the toast stays open. Use `false` to keep it open until the user closes it.

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('Stays until closed', { autoClose: false })
</script>
```

- **Type:** `number | false`
- **Default:** `5000`

### position

Sets the corner or edge of the screen where the toast appears.

```vue
<script setup lang="ts">
const toast = useToast()

toast.success('Saved', { position: ToastPosition.TOP_RIGHT })
</script>
```

- **Type:** `ToastPosition`
- **Default:** `ToastPosition.BOTTOM_CENTER`

#### Options

::options-table
---
options: [
    { value: "TOP_LEFT", description: "Top left corner." },
    { value: "TOP_CENTER", description: "Top edge, centered." },
    { value: "TOP_RIGHT", description: "Top right corner." },
    { value: "BOTTOM_LEFT", description: "Bottom left corner." },
    { value: "BOTTOM_CENTER", description: "Bottom edge, centered." },
    { value: "BOTTOM_RIGHT", description: "Bottom right corner." },
]
---
::

### theme

Sets the look of the toast. In the `design-system` driver all colors come from the design system tokens, so every theme except `DARK` adapts to the active light or dark theme of your app. `DARK` always renders dark. A `vue3-toastify` theme that does not exist here (`auto`) renders as `LIGHT`.

```vue
<script setup lang="ts">
const toast = useToast()

toast.success('Saved', { theme: ToastTheme.LIGHT })
</script>
```

- **Type:** `ToastTheme`
- **Default:** `ToastTheme.BOLD`

#### Options

::options-table
---
options: [
    { value: "BOLD", description: "Filled background by type. `'colored'`, the name `vue3-toastify` uses, works as an alias." },
    { value: "SOFT", description: "Subtle background and border by type." },
    { value: "LIGHT", description: "White surface with a border and an icon colored by type." },
    { value: "DARK", description: "Dark surface with an icon colored by type. Stays dark in light mode." },
]
---
::

### transition

Sets the animation the toast uses to enter and leave. It is skipped when the user prefers reduced motion.

```vue
<script setup lang="ts">
const toast = useToast()

toast.success('Saved', { transition: ToastTransition.ZOOM })
</script>
```

- **Type:** `ToastTransition`
- **Default:** `ToastTransition.SLIDE`

#### Options

::options-table
---
options: [
    { value: "SLIDE", description: "Slides in from the edge of the screen the toast is anchored to." },
    { value: "ZOOM", description: "Scales up from the center." },
    { value: "BOUNCE", description: "Slides in and overshoots slightly before settling." },
    { value: "FLIP", description: "Flips in around the horizontal axis." },
    { value: "NONE", description: "Appears and disappears without animation." },
]
---
::

### useGradientBackground

Renders the background of the toast as a soft diagonal gradient instead of a solid color. The gradient follows the theme: `BOLD` fades the type color slightly, while `SOFT`, `LIGHT` and `DARK` move between two neighboring surface tokens. Only the `design-system` driver uses it.

```vue
<script setup lang="ts">
const toast = useToast()

toast.success('Saved', { useGradientBackground: true })
</script>
```

- **Type:** `boolean`
- **Default:** `false`

### icon

Hides the icon with `false`, or replaces it with the icon name you pass.

```vue
<script setup lang="ts">
const toast = useToast()

toast.success('Copied', { icon: 'mdi:content-copy' })
</script>
```

- **Type:** `boolean | string`
- **Default:** `true` (the icon of the toast type)

### iconMap

Maps toast types to custom icons. Types missing from the map keep their default icon, and `icon` takes precedence over `iconMap`. Only the `design-system` driver uses it.

```vue
<script setup lang="ts">
const toast = useToast()

toast.success('Saved', {
    iconMap: {
        [ToastType.SUCCESS]: 'mdi:check-decagram-outline',
        [ToastType.ERROR]: 'mdi:alert-circle-outline',
    },
})
</script>
```

- **Type:** `Partial<Record<ToastType, string>>`
- **Default:** `undefined`

### closeButton

Shows or hides the close button.

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('No close button', { closeButton: false })
</script>
```

- **Type:** `boolean`
- **Default:** `true`

### hideProgressBar

Hides the bar that empties while the toast is open. It is also hidden when `autoClose` is `false`.

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('No progress bar', { hideProgressBar: true })
</script>
```

- **Type:** `boolean`
- **Default:** `false`

### closeOnClick

Closes the toast when the user clicks it. Clicks on buttons and links inside custom content do not close it in the `design-system` driver.

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('Click does nothing', { closeOnClick: false })
</script>
```

- **Type:** `boolean`
- **Default:** `true`

### pauseOnHover

Pauses the timer while the pointer or the keyboard focus is on the toast.

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('Keeps counting', { pauseOnHover: false })
</script>
```

- **Type:** `boolean`
- **Default:** `true`

### role

Overrides the ARIA role of the toast. See [Accessibility](#accessibility).

```vue
<script setup lang="ts">
const toast = useToast()

toast.error('Not urgent', { role: 'status' })
</script>
```

- **Type:** `string`
- **Default:** `'alert'` for errors, `'status'` for the rest (`design-system` driver)

### toastClass

Adds a class to the toast. Use it to restyle toasts that show your own content.

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('Custom', { toastClass: 'toast-alert' })
</script>
```

- **Type:** `string`

### limit

Sets the maximum number of toasts shown at once. When it is reached, the oldest one closes.

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('Only three at a time', { limit: 3 })
</script>
```

- **Type:** `number`

### onOpen

Runs a callback when the toast opens.

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('Hello', {
    onOpen: () => console.log('Toast opened'),
})
</script>
```

- **Type:** `() => void`

### onClose

Runs a callback when the toast closes.

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('Hello', {
    onClose: () => console.log('Toast closed'),
})
</script>
```

- **Type:** `() => void`

## Drivers

AirUI can show toasts with two drivers. Both receive the same `$toast` calls, so you can switch without changing your components.

::options-table
---
options: [
    { value: "ToastDriver.NATIVE", description: "Uses `vue3-toastify`. This is the default, so nothing changes in existing projects." },
    { value: "ToastDriver.DESIGN_SYSTEM", description: "Uses the toast built into the design system. It styles toasts with the design system tokens and mounts itself the first time it is used, so you don't add anything to your layouts." },
]
---
::

Set the driver once in a Nuxt plugin, with the rest of the [AirUI configuration](/docs/getting-started/configuration#toast-options):

```ts
// plugins/air-ui-config.ts
export default defineNuxtPlugin(() => {
    const dsConfig = useDSConfig()

    dsConfig.toast.driver = ToastDriver.DESIGN_SYSTEM
})
```

The driver is read on every call, so it can also change at runtime. The `design-system` driver supports the options listed in [Props](#props). Anything else on `$toast` (`update`, `promise`, `POSITION`, ...) still comes from `vue3-toastify`, which stays installed.

If you restyle toasts with `.Toastify__*` classes, those styles only apply to the `native` driver. With `design-system`, use `toastClass` and the design system tokens.

### Shared defaults

`useToastifyConfig()` sets the default `autoClose`, `position` and `theme` for both drivers.

```ts
// plugins/air-ui-config.ts
export default defineNuxtPlugin(() => {
    Object.assign(useToastifyConfig(), {
        autoClose: 5000,
        position: ToastPosition.BOTTOM_CENTER,
        theme: ToastTheme.BOLD,
    })
})
```

## Accessibility

The `design-system` driver announces toasts to assistive technologies without moving focus:

- Errors use `role="alert"` with `aria-live="assertive"`. Success, warning, info and default toasts use `role="status"` with `aria-live="polite"`.
- The close button is labeled with `dsConfig.actions.closeText()`, so it follows your translations.
- The timer pauses while the pointer or the keyboard focus is inside the toast, so users have time to read it.
- The enter and leave transitions are disabled when the user prefers reduced motion. The progress bar stays visible because it shows the time left.
- Toasts that must not disappear on their own (`autoClose: false`) should include a way to dismiss them.

<br>

::options-table
---
options: [
    { value: "Escape", description: "Closes the toast that contains the focus." },
    { value: "Tab", description: "Moves the focus to the close button and to any button or link inside the toast." },
    { value: "Enter / Space", description: "Activates the close button." },
]
---
::

## Methods

::options-table
---
options: [
    { value: "$toast.remove(id?)", description: "Closes the toast with that `toastId`, or all of them when no id is given." },
    { value: "$toast.clearAll()", description: "Closes every toast." },
    { value: "$toast.isActive(id)", description: "Returns `true` while a toast with that `toastId` is visible." },
]
---
::

```vue
<script setup lang="ts">
const toast = useToast()

toast.info('Uploading...', { toastId: 'upload', autoClose: false })

const onUploaded = () => {
    toast.remove('upload')
    toast.success('Uploaded', { toastId: 'upload-success' })
}
</script>
```
