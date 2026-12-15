<template>
    <div ref="popoverContainer" class="relative popover-container" @focusout="handleFocusOut">
        <Transition
            :enter-from-class="transitionEnterFromClass"
            :leave-to-class="transitionLeaveToClass"
            enter-active-class="transition ease-out duration-200 motion-reduce:transition-none"
            leave-active-class="transition ease-in duration-150 motion-reduce:transition-none"
            enter-to-class="opacity-100 translate-y-0"
            leave-from-class="opacity-100 translate-y-0"
        >
            <Card
                v-if="isOpen"
                :id="panelId"
                role="dialog"
                :class="[
                    'absolute',
                    'z-10',
                    position === Position.TOP ? 'bottom-full mb-2' : 'top-full mt-2',
                    alignClass,
                    popoverClass,
                    '!shadow-md',
                ]"
            >
                <CardBody>
                    <slot name="content" :onClose="toggle" />
                </CardBody>
            </Card>
        </Transition>

        <!-- Activator -->
        <div
            class="popover-activator"
            @click="handleClick"
            @mouseenter="handleMouseEnter"
            @mouseleave="handleMouseLeave"
            @focusin="handleFocusIn"
        >
            <slot name="activator" :onClick="toggle" />
        </div>
    </div>
</template>

<script setup lang="ts">
// Props
const props = defineProps({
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
    trigger: {
        type: String as PropType<Trigger>,
        default: Trigger.HOVER,
        validator: (value: Trigger) => Object.values(Trigger).includes(value),
    },
    popoverClass: {
        type: [String, Array] as PropType<string | string[]>,
        default: 'min-w-[300px]',
    },
})

// Computed classes
const alignClass = computed(() => {
    const alignVariant: Record<Align, string> = {
        [Align.LEFT]: 'left-0',
        [Align.CENTER]: 'left-1/2 -translate-x-1/2',
        [Align.RIGHT]: 'right-0',
    }

    return alignVariant[props.align as Align] || 'left-1/2 -translate-x-1/2'
})

const transitionEnterFromClass = computed(() => {
    return props.position === Position.TOP ? 'opacity-0 translate-y-2' : 'opacity-0 -translate-y-2'
})

const transitionLeaveToClass = computed(() => {
    return props.position === Position.TOP ? 'opacity-0 translate-y-2' : 'opacity-0 -translate-y-2'
})

// Refs
const popoverContainer = ref<HTMLElement | null>(null)
const panelId = `popover-${useId()}`

// Composables
const [isOpen, toggle] = useToggle(false)
let hoverTimeout: ReturnType<typeof setTimeout>

onClickOutside(popoverContainer, () => {
    isOpen.value = false
})

// The activator is consumer content, so the ARIA state goes on its first interactive element
const getTriggerElement = () =>
    popoverContainer.value?.querySelector<HTMLElement>(
        '.popover-activator :is(button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"]))',
    ) ?? null

const syncTriggerAria = () => {
    const trigger = getTriggerElement()
    if (!trigger) return

    trigger.setAttribute('aria-haspopup', 'dialog')
    trigger.setAttribute('aria-expanded', String(isOpen.value))

    if (isOpen.value) {
        trigger.setAttribute('aria-controls', panelId)
    } else {
        trigger.removeAttribute('aria-controls')
    }
}

onMounted(syncTriggerAria)
watch(isOpen, () => nextTick(syncTriggerAria))

useEventListener(document, 'keydown', (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !isOpen.value) return

    isOpen.value = false
    getTriggerElement()?.focus()
})

// Handlers
const handleFocusIn = () => {
    // Keyboard users have no hover, so focusing the activator opens it too
    if (props.trigger === Trigger.HOVER) {
        clearTimeout(hoverTimeout)
        isOpen.value = true
    }
}

const handleFocusOut = (event: FocusEvent) => {
    if (props.trigger !== Trigger.HOVER) return

    const next = event.relatedTarget as Node | null
    if (next && popoverContainer.value?.contains(next)) return

    isOpen.value = false
}

const handleClick = () => {
    if (props.trigger === Trigger.CLICK) {
        toggle()
    }
}

const handleMouseEnter = () => {
    if (props.trigger === Trigger.HOVER) {
        clearTimeout(hoverTimeout)
        isOpen.value = true
    }
}

const handleMouseLeave = () => {
    if (props.trigger === Trigger.HOVER) {
        hoverTimeout = setTimeout(() => {
            isOpen.value = false
        }, 200)
    }
}
</script>
