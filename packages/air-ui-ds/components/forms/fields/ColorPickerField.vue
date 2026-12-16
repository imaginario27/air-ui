<template>
    <div :class="['flex flex-col', 'w-full', 'gap-2']">
        <!-- Label -->
        <component
            :is="isInline ? 'span' : 'label'"
            v-if="label"
            :for="isInline ? undefined : id"
            :class="['text-sm', 'font-semibold', 'text-left', hasError && 'text-text-error']"
        >
            {{ label }}
            <span v-if="!required && showOptionalLabel" class="font-normal text-text-neutral-subtler">
                {{ optionalLabelText }}
            </span>
        </component>

        <!-- Help Text (top) -->
        <HelpText v-if="helpTextPosition === Position.TOP" :text="helpText" :error="error" />

        <div ref="container" :class="!isInline && 'relative'">
            <!-- Input (the panel opens below or above it) -->
            <div
                v-if="!isInline"
                :class="[
                    'flex gap-2',
                    'items-center',
                    'border',
                    'rounded-md',
                    'transition-all',
                    'text-text-default',
                    'pl-1.5 pr-3',
                    inputSizeClass,
                    hasError ? 'border-border-error text-text-error' : 'border-border-default',
                    (isFocused || isOpen) && 'ring-2 ring-inset ring-border-primary-brand-default',
                    ...glowClass,
                    disabled ? 'bg-background-neutral-disabled' : !transparent && 'bg-background-field',
                    disabled && 'cursor-not-allowed',
                ]"
            >
                <!-- Swatch: opens the panel -->
                <button
                    type="button"
                    :disabled
                    :aria-label="dsConfig.colorPicker.openText()"
                    :aria-expanded="isOpen"
                    aria-haspopup="dialog"
                    :class="[
                        'size-6 shrink-0',
                        'overflow-hidden rounded-md',
                        'border border-border-default',
                        checkerClass,
                        'focus:outline-none focus-visible:ring-2 focus-visible:ring-border-primary-brand-default',
                        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
                    ]"
                    data-testid="color-picker-field-swatch"
                    @click="toggle"
                >
                    <span class="block size-full" :style="{ backgroundColor: swatchColor }" />
                </button>

                <input
                    :id
                    ref="input"
                    type="text"
                    spellcheck="false"
                    autocomplete="off"
                    :aria-label="!label ? ariaLabel : undefined"
                    :placeholder="resolvedPlaceholder"
                    :value="isEditing ? draft : modelValue"
                    :disabled
                    :readonly
                    :required
                    :aria-required="required ? 'true' : undefined"
                    :class="[
                        'w-full',
                        'outline-none',
                        'bg-transparent',
                        'text-sm',
                        'placeholder-text-neutral-subtler',
                        disabled && 'cursor-not-allowed',
                    ]"
                    @focus="handleFocus"
                    @blur="handleBlur"
                    @input="handleInput"
                    @keydown="handleKeydown"
                />

                <!-- Clear -->
                <button
                    v-if="clearable && hasValue && !disabled && !readonly"
                    type="button"
                    :aria-label="dsConfig.forms.clearSelectionText()"
                    :class="iconButtonClass"
                    @click.stop="handleClear"
                >
                    <Icon name="mdi:close-circle" />
                </button>

                <Icon v-if="hasError" name="mdi:alert-circle-outline" iconClass="text-icon-error" />
            </div>

            <!-- Panel -->
            <Transition
                enter-active-class="transition duration-150 ease-out motion-reduce:transition-none"
                enter-from-class="opacity-0 -translate-y-1"
                leave-active-class="transition duration-100 ease-in motion-reduce:transition-none"
                leave-to-class="opacity-0 -translate-y-1"
            >
                <div v-if="isInline || isOpen" ref="panel" :class="panelClass" @keydown.esc.stop="close">
                    <ColorPicker
                        ref="picker"
                        :modelValue
                        :format="currentFormat"
                        :hasAlpha
                        :hasFormatSelect
                        :hasEyeDropper
                        :swatches
                        :hasAddSwatch
                        :maxSwatches
                        :isBoxed="isInline ? isBoxed : true"
                        :ariaLabel="label ?? ariaLabel"
                        :disabled
                        :readonly
                        :class="isInline && hasError && '!border-border-error'"
                        @update:model-value="handlePickerUpdate"
                        @update:format="handleFormatUpdate"
                        @change-end="emit('change-end', $event)"
                        @update:swatches="emit('update:swatches', $event)"
                    />
                </div>
            </Transition>
        </div>

        <!-- Help Text (bottom) -->
        <HelpText v-if="helpTextPosition === Position.BOTTOM" :text="helpText" :error="error" />
    </div>
</template>

<script setup lang="ts">
// Props
const props = defineProps({
    id: {
        type: String as PropType<string>,
        required: true,
    },
    label: String as PropType<string>,
    ariaLabel: String as PropType<string>,
    helpText: String as PropType<string>,
    helpTextPosition: {
        type: String as PropType<Position>,
        default: Position.BOTTOM,
        validator: (value: Position) => Object.values(Position).includes(value),
    },
    variant: {
        type: String as PropType<PickerVariant>,
        default: PickerVariant.INPUT,
        validator: (value: PickerVariant) => Object.values(PickerVariant).includes(value),
    },
    modelValue: {
        type: String as PropType<string | null>,
        default: '',
    },
    format: {
        type: String as PropType<ColorPickerFormat>,
        default: ColorPickerFormat.HEX,
        validator: (value: ColorPickerFormat) => Object.values(ColorPickerFormat).includes(value),
    },
    hasAlpha: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    hasFormatSelect: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    hasEyeDropper: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    swatches: {
        type: Array as PropType<string[]>,
        default: () => [],
    },
    hasAddSwatch: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    maxSwatches: {
        type: Number as PropType<number | null>,
        default: 8,
        validator: (value: number | null) => value === null || value >= 0,
    },
    placeholder: String as PropType<string>,
    size: {
        type: String as PropType<InputSize>,
        default: InputSize.MD,
        validator: (value: InputSize) => Object.values(InputSize).includes(value),
    },
    responsiveSize: {
        type: Boolean as PropType<boolean | null>,
        default: null,
    },
    clearable: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    pickerPosition: {
        type: String as PropType<Position>,
        default: Position.TOP,
        validator: (value: Position) => Object.values(Position).includes(value),
    },
    autoFlip: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    isBoxed: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    validator: {
        type: Function as PropType<(value: unknown) => string | null>,
        default: () => null,
    },
    error: {
        type: String as PropType<string>,
        default: '',
    },
    disabled: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    readonly: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    required: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    showOptionalLabel: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    optionalLabel: String as PropType<string>,
    transparent: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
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
const emit = defineEmits(['update:modelValue', 'update:format', 'update:error', 'change-end', 'update:swatches'])

// Composables
const validationMode = useInjectedValidationMode()
const dsConfig = useDSConfig()
const checkerClass = useColorPickerChecker()

// Refs
const container = ref<HTMLElement | null>(null)
const input = ref<HTMLInputElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const picker = ref<{ focus: () => void } | null>(null)

// States
const isOpen = ref(false)
const isFocused = ref(false)
const isEditing = ref(false)
const draft = ref('')
const currentFormat = ref<ColorPickerFormat>(props.format)

// Computed
const isInline = computed(() => props.variant === PickerVariant.INLINE)
const hasError = computed(() => props.error !== '')
const hasValue = computed(() => Boolean(props.modelValue))

const optionalLabelText = computed(() => props.optionalLabel ?? dsConfig.forms.optionalLabelText())
const resolvedPlaceholder = computed(() => props.placeholder ?? dsConfig.colorPicker.placeholderText())

const parsedValue = computed(() => parseColor(props.modelValue))
const swatchColor = computed(() => {
    const color = parsedValue.value

    return color ? `rgb(${color.r} ${color.g} ${color.b} / ${color.a})` : 'transparent'
})

// Glow
const { glowClass } = useFieldGlow(props, hasError)

const isResponsive = computed(() => props.responsiveSize ?? dsConfig.forms.responsiveSize)

const inputSizeClass = computed(() => {
    if (isResponsive.value && props.size === InputSize.MD) return 'h-[44px] lg:h-[36px]'

    const sizeVariant = {
        [InputSize.MD]: 'h-[36px]',
        [InputSize.LG]: 'h-[44px]',
    }
    return sizeVariant[props.size as InputSize] || 'h-[36px]'
})

const { resolvedPosition } = useAutoFlip(
    panel,
    () => props.pickerPosition,
    () => props.autoFlip,
    isOpen,
)

const panelClass = computed(() => {
    if (isInline.value) return 'flex'

    return [
        'absolute left-0 z-50 rounded-lg shadow-lg',
        resolvedPosition.value === Position.TOP ? 'bottom-full mb-1' : 'top-full mt-1',
    ]
})

const iconButtonClass = [
    'text-icon-default',
    'hover:text-icon-neutral-subtle',
    'focus:outline-none',
    'transition-colors',
    'cursor-pointer',
    'h-[20px]',
]

// Methods
const runValidation = () => {
    if (!props.required || !props.validator) return

    emit('update:error', props.validator(props.modelValue) ?? '')
}

const open = async () => {
    if (props.disabled || props.readonly || isInline.value) return

    isOpen.value = true
    await nextTick()
    picker.value?.focus()
}

const close = () => {
    if (!isOpen.value) return

    isOpen.value = false
    input.value?.focus()

    if (validationMode.value === FormValidationMode.BLUR) runValidation()
}

const toggle = () => {
    if (isOpen.value) close()
    else open()
}

// What was typed is written in the format of the picker once it is a color
const commitDraft = () => {
    const text = draft.value.trim()
    const parsed = parseColor(text)

    if (parsed) {
        const color = props.hasAlpha ? parsed : { ...parsed, a: 1 }
        const value = formatColor(color, currentFormat.value)

        if (value !== props.modelValue) emit('update:modelValue', value)
    } else if (text === '' && props.modelValue) {
        emit('update:modelValue', '')
    }
}

// Handlers
const handleFocus = () => {
    isFocused.value = true
    isEditing.value = true
    draft.value = props.modelValue ?? ''
}

const handleBlur = () => {
    commitDraft()
    isFocused.value = false
    isEditing.value = false

    if (validationMode.value === FormValidationMode.BLUR && !isOpen.value) runValidation()
}

const handleInput = (event: Event) => {
    draft.value = (event.target as HTMLInputElement).value
}

const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
        event.preventDefault()
        commitDraft()
    } else if (event.key === 'ArrowDown') {
        event.preventDefault()
        open()
    } else if (event.key === 'Escape') {
        close()
    }
}

const handlePickerUpdate = (value: string) => {
    emit('update:modelValue', value)
}

const handleFormatUpdate = (format: ColorPickerFormat) => {
    currentFormat.value = format
    emit('update:format', format)
}

const handleClear = () => {
    emit('update:modelValue', '')
    input.value?.focus()
}

onClickOutside(container, () => {
    if (!isOpen.value) return

    isOpen.value = false
    if (validationMode.value === FormValidationMode.BLUR) runValidation()
})

// Watchers
watch(
    () => props.format,
    (format) => {
        currentFormat.value = format
    },
)

watch(
    () => props.modelValue,
    () => {
        if (validationMode.value === FormValidationMode.BLUR) runValidation()
    },
)

defineExpose({ open, close })
</script>
