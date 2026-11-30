<template>
    <Teleport to="body">
        <Transition
            appear
            enter-active-class="transition-opacity duration-300 ease-out"
            enter-from-class="opacity-0"
            leave-active-class="transition-opacity duration-200 ease-in"
            leave-to-class="opacity-0"
        >
            <div
                v-if="modelValue"
                :id
                :class="[
                    'fixed',
                    'inset-0',
                    'z-9999',
                    'bg-background-overlay',
                    'backdrop-blur-sm',
                    'overflow-y-auto',
                    overlayClass,
                ]"
            >
                <div
                    :class="[
                        'modal-container',
                        'min-h-full',
                        'flex',
                        'w-full',
                        'items-center',
                        'justify-center',
                        'p-4',
                        containerClass,
                    ]"
                    @click.self="closeModalOnClickOutside"
                >
                    <Transition
                        appear
                        enter-active-class="transition-all duration-300 ease-out"
                        enter-from-class="opacity-0 scale-95"
                        leave-active-class="transition-all duration-200 ease-in"
                        leave-to-class="opacity-0 scale-95"
                    >
                        <div
                            v-show="modelValue"
                            ref="dialogRef"
                            role="dialog"
                            aria-modal="true"
                            tabindex="-1"
                            :aria-labelledby="ariaLabelledby"
                            :class="[
                                'bg-background-container-surface rounded-lg shadow-xl',
                                'relative w-full my-8',
                                'overflow-visible',
                                cardClass,
                            ]"
                        >
                            <ActionIconButton
                                v-if="hasCornerCloseButton"
                                :styleType="ButtonStyleType.NEUTRAL_TRANSPARENT"
                                :size="ButtonSize.MD"
                                icon="mdi:close"
                                :ariaLabel="resolvedCloseAriaLabel"
                                class="absolute top-4 right-4 z-10"
                                @click="closeModal"
                            />

                            <div
                                ref="contentRef"
                                data-surface="modal"
                                :class="[
                                    'p-4 md:p-6',
                                    '[--color-background-container-surface:var(--color-background-surface)]',
                                    glowClass.length ? 'rounded-lg transition-shadow duration-200' : undefined,
                                    cardClass,
                                    ...glowClass,
                                ]"
                            >
                                <slot />
                            </div>
                        </div>
                    </Transition>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup lang="ts">
// Refs
const dialogRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const previouslyFocusedElement = ref<HTMLElement | null>(null)

// State
const previousBodyOverflow = ref<string | null>(null)
const previousBodyPaddingRight = ref<string | null>(null)

// Props
const props = defineProps({
    modelValue: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    closeOnClickOutside: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    hasCornerCloseButton: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    overlayClass: String as PropType<string>,
    containerClass: String as PropType<string>,
    cardClass: {
        type: String as PropType<string>,
        default: 'max-w-[600px]',
    },
    id: String as PropType<string>,
    ariaLabelledby: String as PropType<string>,
    closeAriaLabel: String as PropType<string>,
    glowColorMode: {
        type: String as PropType<GlowColorMode>,
        validator: (value: GlowColorMode) => Object.values(GlowColorMode).includes(value),
    },
    glowTrigger: {
        type: String as PropType<GlowTrigger>,
        validator: (value: GlowTrigger) => Object.values(GlowTrigger).includes(value),
    },
    glowType: {
        type: String as PropType<GlowType>,
        validator: (value: GlowType) => Object.values(GlowType).includes(value),
    },
    glowOpacity: {
        type: Number as PropType<number>,
        validator: (value: number) => value >= 0 && value <= 100,
    },
    glowSize: {
        type: Number as PropType<number | null>,
        validator: (value: number | null) => value === null || value >= 0,
    },
})

// Emits
const emit = defineEmits(['update:modelValue', 'close'])

// Composables
const dsConfig = useDSConfig()
const modalStack = useModalStack()
const glowSettings = useGlowSettings('modal', props)
const { glowClass } = useGlow(glowSettings.colorMode, {
    trigger: glowSettings.trigger,
    type: glowSettings.type,
    opacity: glowSettings.opacity,
    size: glowSettings.size,
    focusWithin: true,
    colorClass: '[--glow-color:var(--color-background-neutral-bold)]',
    sizeClass: '[--glow-size:12px]',
})

// Computed
const resolvedCloseAriaLabel = computed(() => props.closeAriaLabel ?? dsConfig.actions.closeText())

// Handlers
const closeModal = () => {
    emit('update:modelValue', false)
    emit('close') // Useful for triggering actions on close
}

const closeModalOnClickOutside = () => {
    if (props.closeOnClickOutside) {
        closeModal()
    }
}

const handleEscKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && modalStack.isTop()) {
        closeModal()
    }
}

const handleFocusTrap = (event: KeyboardEvent) => {
    if (event.key !== 'Tab' || !dialogRef.value || !modalStack.isTop()) return

    const focusableElements = dialogRef.value.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    if (focusableElements.length === 0) return

    const first = focusableElements[0]!
    const last = focusableElements[focusableElements.length - 1]!

    if (event.shiftKey) {
        if (document.activeElement === first) {
            event.preventDefault()
            last.focus()
        }
    } else {
        if (document.activeElement === last) {
            event.preventDefault()
            first.focus()
        }
    }
}

// Event listeners
const addEscListener = () => {
    modalStack.push()
    globalThis.addEventListener('keydown', handleEscKey)
    globalThis.addEventListener('keydown', handleFocusTrap)
}

const removeEscListener = () => {
    modalStack.remove()
    globalThis.removeEventListener('keydown', handleEscKey)
    globalThis.removeEventListener('keydown', handleFocusTrap)
}

const lockScroll = () => {
    if (previousBodyOverflow.value === null) {
        previousBodyOverflow.value = document.body.style.overflow
    }

    if (previousBodyPaddingRight.value === null) {
        previousBodyPaddingRight.value = document.body.style.paddingRight
    }

    const previousViewportWidth = document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    const currentViewportWidth = document.documentElement.clientWidth
    const layoutShiftWidth = Math.max(0, currentViewportWidth - previousViewportWidth)

    const computedPaddingRight = Number.parseFloat(getComputedStyle(document.body).paddingRight)
    const currentPaddingRight = Number.isNaN(computedPaddingRight) ? 0 : computedPaddingRight

    if (layoutShiftWidth > 0) {
        document.body.style.paddingRight = `${currentPaddingRight + layoutShiftWidth}px`
    }
}

const unlockScroll = () => {
    document.body.style.overflow = previousBodyOverflow.value ?? ''
    document.body.style.paddingRight = previousBodyPaddingRight.value ?? ''

    previousBodyOverflow.value = null
    previousBodyPaddingRight.value = null
}

// Watch for `modelValue` changes
watch(
    () => props.modelValue,
    (newValue) => {
        if (!import.meta.client) return

        if (newValue) {
            previouslyFocusedElement.value = document.activeElement as HTMLElement
            addEscListener()
            lockScroll()
            nextTick(() => {
                const firstFocusable = contentRef.value?.querySelector<HTMLElement>(
                    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
                )
                if (firstFocusable) {
                    firstFocusable.focus()
                } else {
                    dialogRef.value?.focus()
                }
            })
        } else {
            removeEscListener()
            unlockScroll()
            previouslyFocusedElement.value?.focus()
        }
    },
    { immediate: true },
)

// Cleanup on component unmount
onUnmounted(() => {
    removeEscListener()
    unlockScroll()
})
</script>
