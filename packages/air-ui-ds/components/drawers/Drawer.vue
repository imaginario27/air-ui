<template>
    <Teleport to="body">
        <!-- Overlay -->
        <Transition
            enter-active-class="transition-opacity duration-200 ease-out motion-reduce:transition-none"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition-opacity duration-200 ease-in motion-reduce:transition-none"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
        >
            <div
                v-if="isOpen && hasOverlay"
                :class="['fixed', 'inset-0', 'bg-background-overlay', 'backdrop-blur-sm', 'z-[10000]', overlayClass]"
                @click="closeOnOverlayClick ? close() : null"
            />
        </Transition>

        <!-- Drawer -->
        <Transition
            :enter-active-class="transitionClasses.enterActive"
            :enter-from-class="transitionClasses.enterFrom"
            :enter-to-class="transitionClasses.enterTo"
            :leave-active-class="transitionClasses.leaveActive"
            :leave-from-class="transitionClasses.leaveFrom"
            :leave-to-class="transitionClasses.leaveTo"
            @after-leave="resetDrag"
        >
            <div
                v-if="isOpen"
                ref="drawerRef"
                role="dialog"
                aria-modal="true"
                tabindex="-1"
                :aria-labelledby="hasHeader ? titleId : undefined"
                :aria-label="hasHeader ? undefined : title"
                data-surface="container"
                :class="[
                    'fixed',
                    'bg-background-container-surface',
                    'shadow-xl',
                    'z-[10000]',
                    'p-4',
                    'flex',
                    'flex-col',
                    'gap-4',
                    positionClasses,
                    sizeClasses,
                    drawerClass,
                    borderClass,
                    isSheetActive && 'rounded-t-2xl',
                ]"
                :style="[drawerInlineStyle, dragStyle]"
                @transitionend.self="handleTransitionEnd"
            >
                <!-- Sheet handle -->
                <div
                    v-if="isSheetActive"
                    aria-hidden="true"
                    data-sheet-handle
                    :class="['flex', 'justify-center', '-mt-2', 'py-2', 'cursor-grab', 'touch-none', 'select-none']"
                    @pointerdown="startDrag"
                >
                    <span :class="['h-1', 'w-10', 'rounded-full', 'bg-icon-neutral-subtler']" />
                </div>

                <!-- Header -->
                <div v-if="hasHeader" :class="['flex', 'items-center', 'justify-between', 'gap-3', headerClass]">
                    <component :is="titleHeadingTag" :id="titleId" :class="['text-lg', 'font-semibold', titleClass]">
                        {{ title }}
                    </component>

                    <ActionIconButton
                        v-if="hasCloseButton"
                        :icon="buttonCloseIcon"
                        :styleType="ButtonStyleType.NEUTRAL_TRANSPARENT"
                        :ariaLabel="resolvedCloseAriaLabel"
                        @click="close"
                    />
                </div>

                <!-- Content -->
                <div :class="['flex-1', 'overflow-y-auto', drawerContentClass]">
                    <slot />
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup lang="ts">
// Props
const props = defineProps({
    modelValue: {
        type: Boolean as PropType<boolean>,
        required: true,
    },
    direction: {
        type: String as PropType<Direction>,
        default: Direction.RIGHT,
        validator: (value: Direction) => Object.values(Direction).includes(value),
    },
    maxSize: {
        type: Number as PropType<number>,
        default: 320,
    },
    hasHeader: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    hasCloseButton: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    hasOverlay: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    closeOnOverlayClick: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    title: {
        type: String as PropType<string>,
        default: 'Drawer',
    },
    titleHeadingTag: {
        type: String as PropType<'h2' | 'h3' | 'h4' | 'h5' | 'h6'>,
        default: 'h2',
    },
    buttonCloseIcon: {
        type: String as PropType<string>,
        default: 'mdi:close',
    },
    hasBorder: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    lockBodyScroll: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    isSheet: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    drawerClass: String as PropType<string>,
    drawerContentClass: String as PropType<string>,
    overlayClass: String as PropType<string>,
    headerClass: String as PropType<string>,
    titleClass: String as PropType<string>,
    closeAriaLabel: String as PropType<string>,
})

// Refs
const drawerRef = ref<HTMLElement | null>(null)
const previouslyFocusedElement = ref<HTMLElement | null>(null)

// Composables
const dsConfig = useDSConfig()
const modalStack = useModalStack()
const { handleTabKey, getFocusableElements } = useFocusTrap(drawerRef, () => modalStack.isTop())
const titleId = useId()

// Sheet (bottom drawer that can be dragged down to close)
const SHEET_CLOSE_THRESHOLD = 100
const dragOffset = ref(0)
const isDragging = ref(false)
const isSnapping = ref(false)
let dragStartY = 0

// Computed
const isSheetActive = computed(() => props.isSheet && props.direction === Direction.BOTTOM)
const resolvedCloseAriaLabel = computed(() => props.closeAriaLabel ?? dsConfig.actions.closeText())

// Emits
const emit = defineEmits(['update:modelValue'])

const isOpen = computed(() => props.modelValue)

// Computed classes
const positionClasses = computed(() => {
    const map: Record<Direction, string[]> = {
        [Direction.RIGHT]: ['top-0', 'right-0', 'h-full'],
        [Direction.LEFT]: ['top-0', 'left-0', 'h-full'],
        [Direction.TOP]: ['top-0', 'left-0', 'w-full'],
        [Direction.BOTTOM]: ['bottom-0', 'left-0', 'w-full'],
    }

    return map[props.direction]
})

const sizeClasses = computed(() => {
    if (props.direction === Direction.LEFT || props.direction === Direction.RIGHT) {
        return ['w-full']
    }

    return []
})

const drawerInlineStyle = computed(() => {
    if (props.direction === Direction.LEFT || props.direction === Direction.RIGHT) {
        return { maxWidth: props.maxSize + 'px' }
    }

    return { maxHeight: props.maxSize + 'px' }
})

const dragStyle = computed(() => {
    if (isDragging.value) return { transform: `translateY(${dragOffset.value}px)`, transition: 'none' }
    if (isSnapping.value) return { transform: 'translateY(0px)', transition: 'transform 200ms ease-out' }
    if (dragOffset.value > 0) return { transform: `translateY(${dragOffset.value}px)` }

    return {}
})

const transitionClasses = computed(() => {
    const base = 'transform transition-transform duration-300 ease-out motion-reduce:transition-none'
    const leaveBase = 'transform transition-transform duration-300 ease-in motion-reduce:transition-none'

    const map: Record<
        Direction,
        {
            enterActive: string
            enterFrom: string
            enterTo: string
            leaveActive: string
            leaveFrom: string
            leaveTo: string
        }
    > = {
        [Direction.RIGHT]: {
            enterActive: base,
            enterFrom: 'translate-x-full',
            enterTo: 'translate-x-0',
            leaveActive: leaveBase,
            leaveFrom: 'translate-x-0',
            leaveTo: 'translate-x-full',
        },
        [Direction.LEFT]: {
            enterActive: base,
            enterFrom: '-translate-x-full',
            enterTo: 'translate-x-0',
            leaveActive: leaveBase,
            leaveFrom: 'translate-x-0',
            leaveTo: '-translate-x-full',
        },
        [Direction.TOP]: {
            enterActive: base,
            enterFrom: '-translate-y-full',
            enterTo: 'translate-y-0',
            leaveActive: leaveBase,
            leaveFrom: 'translate-y-0',
            leaveTo: '-translate-y-full',
        },
        [Direction.BOTTOM]: {
            enterActive: base,
            enterFrom: 'translate-y-full',
            enterTo: 'translate-y-0',
            leaveActive: leaveBase,
            leaveFrom: 'translate-y-0',
            leaveTo: 'translate-y-full',
        },
    }

    return map[props.direction]
})

const borderClass = computed(() => {
    if (!props.hasBorder) return ''

    const colorClass = 'border-border-default'

    switch (props.direction) {
        case Direction.RIGHT:
            return `border-l ${colorClass}`
        case Direction.LEFT:
            return `border-r ${colorClass}`
        case Direction.TOP:
            return `border-b ${colorClass}`
        case Direction.BOTTOM:
            return `border-t ${colorClass}`
        default:
            return ''
    }
})

// Handlers
const close = () => {
    emit('update:modelValue', false)
}

const handleEscKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && modalStack.isTop()) {
        close()
    }
}

// Sheet drag handlers
const moveDrag = (event: PointerEvent) => {
    dragOffset.value = Math.max(0, event.clientY - dragStartY)
}

const stopDragListeners = () => {
    globalThis.removeEventListener('pointermove', moveDrag)
    globalThis.removeEventListener('pointerup', endDrag)
    globalThis.removeEventListener('pointercancel', endDrag)
}

const snapBack = () => {
    if (dragOffset.value === 0) return

    isSnapping.value = true
    dragOffset.value = 0
}

const endDrag = () => {
    stopDragListeners()
    isDragging.value = false

    if (dragOffset.value < SHEET_CLOSE_THRESHOLD) {
        snapBack()
        return
    }

    close()
    // If the parent keeps the drawer open, return it to its place
    nextTick(() => {
        if (props.modelValue) snapBack()
    })
}

const startDrag = (event: PointerEvent) => {
    if (!isSheetActive.value) return

    dragStartY = event.clientY
    isDragging.value = true
    isSnapping.value = false
    globalThis.addEventListener('pointermove', moveDrag)
    globalThis.addEventListener('pointerup', endDrag)
    globalThis.addEventListener('pointercancel', endDrag)
}

const resetDrag = () => {
    isDragging.value = false
    isSnapping.value = false
    dragOffset.value = 0
}

const handleTransitionEnd = () => {
    isSnapping.value = false
}

// Event listeners
const addEscListener = () => {
    modalStack.push()
    globalThis.addEventListener('keydown', handleEscKey)
    globalThis.addEventListener('keydown', handleTabKey)
}

const removeEscListener = () => {
    modalStack.remove()
    globalThis.removeEventListener('keydown', handleEscKey)
    globalThis.removeEventListener('keydown', handleTabKey)
}

// Watchers
watch(
    () => props.modelValue,
    (newValue) => {
        if (!import.meta.client) return

        if (newValue) {
            previouslyFocusedElement.value = document.activeElement as HTMLElement
            addEscListener()
            nextTick(() => {
                const firstFocusable = getFocusableElements()[0]
                if (firstFocusable) {
                    firstFocusable.focus()
                } else {
                    drawerRef.value?.focus()
                }
            })
        } else {
            removeEscListener()
            previouslyFocusedElement.value?.focus()
        }
    },
    { immediate: true },
)

onUnmounted(() => {
    stopDragListeners()
    removeEscListener()
})

// Locks and unlocks the background scroll while modal is open
useHead(() => {
    return props.modelValue && props.lockBodyScroll
        ? {
              bodyAttrs: {
                  class: 'modal-open',
              },
          }
        : {
              bodyAttrs: {
                  class: '',
              },
          }
})
</script>
