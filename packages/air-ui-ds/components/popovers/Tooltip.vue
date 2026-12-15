<template>
    <div ref="tooltipContainer" class="relative inline-block tooltip-container">
        <Transition
            :enter-from-class="transitionClass"
            :leave-to-class="transitionClass"
            enter-active-class="transition ease-out duration-150 motion-reduce:transition-none"
            leave-active-class="transition ease-in duration-100 motion-reduce:transition-none"
            enter-to-class="opacity-100 translate-y-0"
            leave-from-class="opacity-100 translate-y-0"
        >
            <div
                v-if="isOpen"
                :id="tooltipId"
                ref="panel"
                role="tooltip"
                :class="[
                    'absolute z-10 w-max max-w-[min(260px,calc(100vw-1rem))] pointer-events-none',
                    'px-2 py-1 rounded text-xs shadow-md',
                    'bg-background-neutral-filled-default text-text-neutral-on-neutral-filled-bg',
                    resolvedPosition === Position.TOP ? 'bottom-full mb-1' : 'top-full mt-1',
                    alignClass,
                    tooltipClass,
                ]"
            >
                <slot name="content">{{ text }}</slot>
            </div>
        </Transition>

        <!-- Activator -->
        <div
            ref="activator"
            class="tooltip-activator"
            @pointerenter="handlePointerEnter"
            @pointerleave="handlePointerLeave"
            @pointerdown="handlePointerDown"
            @focusin="handleFocusIn"
            @focusout="close"
        >
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
// Props
const props = defineProps({
    text: {
        type: String as PropType<string>,
        default: '',
    },
    position: {
        type: String as PropType<Position>,
        default: Position.TOP,
        validator: (value: Position) => Object.values(Position).includes(value),
    },
    align: {
        type: String as PropType<Align>,
        default: Align.CENTER,
        validator: (value: Align) => Object.values(Align).includes(value),
    },
    delay: {
        type: Number as PropType<number>,
        default: 300,
    },
    autoFlip: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    tooltipClass: {
        type: [String, Array] as PropType<string | string[]>,
        default: '',
    },
})

// Refs
const tooltipContainer = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const activator = ref<HTMLElement | null>(null)
const tooltipId = `tooltip-${useId()}`
const isOpen = ref(false)
let openTimeout: ReturnType<typeof setTimeout>

// Same flip logic as the pickers: it moves to the other side when it does not fit in the window
const { resolvedPosition } = useAutoFlip(
    panel,
    () => props.position,
    () => props.autoFlip,
    isOpen,
)

// Computed classes
const alignClass = computed(() => {
    const alignVariant: Record<Align, string> = {
        [Align.LEFT]: 'left-0',
        [Align.CENTER]: 'left-1/2 -translate-x-1/2',
        [Align.RIGHT]: 'right-0',
    }

    return alignVariant[props.align as Align] || 'left-1/2 -translate-x-1/2'
})

const transitionClass = computed(() =>
    resolvedPosition.value === Position.TOP ? 'opacity-0 translate-y-1' : 'opacity-0 -translate-y-1',
)

// The activator is consumer content, so aria-describedby goes on its first focusable element.
// When it has none (an icon, a text), the activator wrapper becomes the focusable element.
const getInteractiveElement = () =>
    activator.value?.querySelector<HTMLElement>(
        ':is(button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"]))',
    ) ?? null

const syncTriggerAria = () => {
    const trigger = getInteractiveElement() ?? activator.value
    if (!trigger) return

    if (trigger === activator.value) trigger.setAttribute('tabindex', '0')

    if (isOpen.value) {
        trigger.setAttribute('aria-describedby', tooltipId)
    } else {
        trigger.removeAttribute('aria-describedby')
    }
}

onMounted(syncTriggerAria)
watch(isOpen, () => nextTick(syncTriggerAria))

// Handlers
// Touch has no hover: a tap toggles the tooltip at once, and tapping outside closes it
let isTouch = false

const open = () => {
    clearTimeout(openTimeout)
    openTimeout = setTimeout(() => {
        isOpen.value = true
    }, props.delay)
}

const close = () => {
    clearTimeout(openTimeout)
    isOpen.value = false
}

const handlePointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== 'touch') open()
}

const handlePointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== 'touch') close()
}

const handlePointerDown = (event: PointerEvent) => {
    isTouch = event.pointerType === 'touch'
    if (!isTouch) return

    clearTimeout(openTimeout)
    isOpen.value = !isOpen.value
}

// The focus that follows a tap must not reopen what the tap just toggled
const handleFocusIn = () => {
    if (!isTouch) open()
}

onClickOutside(tooltipContainer, close)

useEventListener(document, 'keydown', (event: KeyboardEvent) => {
    isTouch = false
    if (event.key === 'Escape' && isOpen.value) close()
})

onBeforeUnmount(() => clearTimeout(openTimeout))
</script>
