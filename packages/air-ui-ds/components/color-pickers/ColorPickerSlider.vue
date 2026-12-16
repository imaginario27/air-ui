<template>
    <div
        ref="track"
        :class="[
            'relative',
            'h-3',
            'rounded-full',
            'select-none touch-none',
            hasTransparency && checkerClass,
            isInteractive ? 'cursor-pointer' : 'cursor-not-allowed',
        ]"
        data-testid="color-picker-slider"
        @pointerdown="handleTrackPointerDown"
    >
        <div class="absolute inset-0 rounded-full" :style="trackStyle" />

        <button
            type="button"
            role="slider"
            :disabled
            :aria-label="ariaLabel"
            :aria-valuemin="min"
            :aria-valuemax="max"
            :aria-valuenow="normalizedValue"
            :aria-readonly="readonly || undefined"
            :class="[
                'absolute top-1/2',
                'size-4',
                '-translate-x-1/2 -translate-y-1/2',
                'rounded-full',
                'border-2 border-border-neutral-bold',
                'bg-background-container-surface',
                'shadow-sm',
                'disabled:opacity-100!',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-border-primary-brand-default',
                isInteractive ? 'cursor-grab active:cursor-grabbing' : 'cursor-not-allowed',
            ]"
            :style="{ left: `${percent}%` }"
            data-testid="color-picker-slider-thumb"
            @pointerdown.stop.prevent="startDrag"
            @keydown="handleKeydown"
        />
    </div>
</template>

<script setup lang="ts">
// Props
const props = defineProps({
    modelValue: {
        type: Number as PropType<number>,
        default: 0,
    },
    min: {
        type: Number as PropType<number>,
        default: 0,
    },
    max: {
        type: Number as PropType<number>,
        default: 100,
    },
    step: {
        type: Number as PropType<number>,
        default: 1,
    },
    ariaLabel: String as PropType<string>,
    // Background of the track: the gradient the channel goes through
    trackStyle: {
        type: Object as PropType<Record<string, string>>,
        default: () => ({}),
    },
    hasTransparency: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    disabled: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    readonly: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
})

// Emits
const emit = defineEmits(['update:modelValue', 'change-end'])

// Refs and states
const track = ref<HTMLElement | null>(null)
const isDragging = ref(false)
const checkerClass = useColorPickerChecker()

// Computed
const isInteractive = computed(() => !props.disabled && !props.readonly)

const clamp = (value: number) => Math.min(Math.max(value, props.min), props.max)

const normalizedValue = computed(() => clamp(Number(props.modelValue) || 0))

const percent = computed(() => ((normalizedValue.value - props.min) / (props.max - props.min)) * 100)

// Methods
const updateFromPointer = (event: PointerEvent) => {
    const rect = track.value?.getBoundingClientRect()
    if (!rect || rect.width === 0) return

    const ratio = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
    const value = props.min + ratio * (props.max - props.min)

    emit('update:modelValue', props.step > 0 ? clamp(Math.round(value / props.step) * props.step) : clamp(value))
}

const onPointerMove = (event: PointerEvent) => {
    if (isDragging.value) updateFromPointer(event)
}

const stopDragging = () => {
    if (isDragging.value) emit('change-end', normalizedValue.value)

    isDragging.value = false
    globalThis.removeEventListener('pointermove', onPointerMove)
    globalThis.removeEventListener('pointerup', stopDragging)
}

const startDrag = (event: PointerEvent) => {
    if (!isInteractive.value) return

    event.preventDefault()
    isDragging.value = true
    globalThis.addEventListener('pointermove', onPointerMove)
    globalThis.addEventListener('pointerup', stopDragging)
}

const handleTrackPointerDown = (event: PointerEvent) => {
    if (!isInteractive.value) return

    updateFromPointer(event)
    startDrag(event)
}

const commitValue = (value: number) => {
    emit('update:modelValue', clamp(value))
    emit('change-end', clamp(value))
}

const handleKeydown = (event: KeyboardEvent) => {
    if (!isInteractive.value) return

    const step = props.step > 0 ? props.step : 1
    const deltas: Record<string, number> = {
        ArrowRight: step,
        ArrowUp: step,
        ArrowLeft: -step,
        ArrowDown: -step,
        PageUp: step * 10,
        PageDown: -step * 10,
    }

    if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault()
        commitValue(event.key === 'Home' ? props.min : props.max)
        return
    }

    const delta = deltas[event.key]
    if (delta === undefined) return

    event.preventDefault()
    commitValue(normalizedValue.value + delta)
}

onBeforeUnmount(stopDragging)
</script>
