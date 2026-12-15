<template>
    <div :class="['flex flex-col', 'w-full', 'gap-2']">
        <!-- Label -->
        <div v-if="label" class="w-full flex gap-2 justify-between">
            <label :for="id" :class="['text-sm', 'font-semibold', 'text-left', hasError && 'text-text-error']">
                {{ label }}
                <span v-if="!required && showOptionalLabel" class="font-normal text-text-neutral-subtler">
                    {{ optionalLabelText }}
                </span>
            </label>
        </div>

        <!-- Help Text (top) -->
        <HelpText v-if="helpTextPosition === Position.TOP" :text="helpText" :error="error" />

        <!-- Input Container -->
        <div
            :class="[
                'flex items-stretch',
                'border',
                'rounded-md',
                'transition-all',
                'text-text-default',
                inputSizeClass,
                hasError ? 'border-border-error text-text-error' : 'border-border-default',
                isFocused && 'ring-2 focus-within:ring-inset focus-within:ring-border-primary-brand-default',
                disabled ? 'bg-background-neutral-disabled' : !transparent && 'bg-background-field',
                disabled && 'cursor-not-allowed',
                ...glowClass,
            ]"
        >
            <!-- Decrement -->
            <button
                type="button"
                :aria-label="resolvedDecrementAriaLabel"
                :disabled="isDecrementDisabled"
                :class="[...stepButtonClass, 'border-r', 'border-border-default', 'rounded-l-md']"
                @click="stepBy(-1)"
            >
                <Icon name="mdi:minus" />
            </button>

            <!-- Input -->
            <input
                :id
                type="text"
                role="spinbutton"
                inputmode="decimal"
                autocomplete="off"
                :aria-label="!label ? ariaLabel : undefined"
                :aria-valuenow="currentValue ?? undefined"
                :aria-valuemin="min"
                :aria-valuemax="max"
                :aria-required="required ? 'true' : undefined"
                :placeholder
                :value="text"
                :readonly
                :disabled
                :required
                :class="[
                    'w-full',
                    'min-w-0',
                    'px-2',
                    'text-center',
                    'outline-none',
                    'bg-transparent',
                    'text-sm',
                    'placeholder-text-neutral-subtler',
                    disabled && 'cursor-not-allowed',
                    inputClass,
                ]"
                @focus="handleFocus"
                @blur="handleBlur"
                @input="handleInput"
                @keydown="handleKeydown"
            />

            <!-- Increment -->
            <button
                type="button"
                :aria-label="resolvedIncrementAriaLabel"
                :disabled="isIncrementDisabled"
                :class="[...stepButtonClass, 'border-l', 'border-border-default', 'rounded-r-md']"
                @click="stepBy(1)"
            >
                <Icon name="mdi:plus" />
            </button>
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
    placeholder: String as PropType<string>,
    helpText: String as PropType<string>,
    helpTextPosition: {
        type: String as PropType<Position>,
        default: Position.BOTTOM,
        validator: (value: Position) => Object.values(Position).includes(value),
    },
    size: {
        type: String as PropType<InputSize>,
        default: InputSize.MD,
        validator: (value: InputSize) => Object.values(InputSize).includes(value),
    },
    responsiveSize: {
        type: Boolean as PropType<boolean | null>,
        default: null,
    },
    modelValue: {
        type: Number as PropType<number | null>,
        default: null,
    },
    min: Number as PropType<number>,
    max: Number as PropType<number>,
    step: {
        type: Number as PropType<number>,
        default: 1,
        validator: (value: number) => value > 0,
    },
    locale: {
        type: String as PropType<string>,
        default: 'en-GB',
    },
    formatOptions: {
        type: Object as PropType<Intl.NumberFormatOptions>,
        default: () => ({}),
    },
    validator: {
        type: Function as PropType<(value: number | null) => string | null>,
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
    inputClass: String as PropType<string>,
    incrementAriaLabel: String as PropType<string>,
    decrementAriaLabel: String as PropType<string>,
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
const emit = defineEmits(['update:modelValue', 'update:error'])

// States
const isFocused = ref(false)
const text = ref('')
const isDirty = ref(false)

// Composables
const validationMode = useInjectedValidationMode()
const dsConfig = useDSConfig()
const resolvedIncrementAriaLabel = computed(() => props.incrementAriaLabel ?? dsConfig.forms.numberIncrementText())
const resolvedDecrementAriaLabel = computed(() => props.decrementAriaLabel ?? dsConfig.forms.numberDecrementText())
const optionalLabelText = computed(() => props.optionalLabel ?? dsConfig.forms.optionalLabelText())

// Computed States
const hasError = computed(() => props.error !== '')
const isResponsive = computed(() => props.responsiveSize ?? dsConfig.forms.responsiveSize)
const isInteractive = computed(() => !props.disabled && !props.readonly)

// Glow
const { glowClass } = useFieldGlow(props, hasError)

// Number formatting. Group and decimal symbols are read from the locale so typed text can be parsed back.
const numberFormat = computed(
    () => new Intl.NumberFormat(props.locale, { maximumFractionDigits: 20, ...props.formatOptions }),
)

const separators = computed(() => {
    const parts = new Intl.NumberFormat(props.locale).formatToParts(12345.6)

    return {
        group: parts.find((part) => part.type === 'group')?.value ?? '',
        decimal: parts.find((part) => part.type === 'decimal')?.value ?? '.',
    }
})

const formatValue = (value: number | null) => (value === null ? '' : numberFormat.value.format(value))

const parseText = (value: string): number | null => {
    const { group, decimal } = separators.value
    let normalized = value.replace(/[\s\u00A0\u202F]/g, '')

    if (group.trim()) normalized = normalized.split(group).join('')
    normalized = normalized.replace(decimal, '.').replace(/[^\d.-]/g, '')

    if (normalized === '' || normalized === '-' || normalized === '.') return null

    const parsed = Number(normalized)

    return Number.isFinite(parsed) ? parsed : null
}

const countDecimals = (value: number) => value.toString().split('.')[1]?.length ?? 0

const clamp = (value: number) => {
    let result = value

    if (props.min !== undefined && result < props.min) result = props.min
    if (props.max !== undefined && result > props.max) result = props.max

    return result
}

// While the user types, the value comes from the text. Otherwise it is the model, so a formatted text
// (currency, units) never has to be read back.
const currentValue = computed(() => (isDirty.value ? parseText(text.value) : props.modelValue))

const isDecrementDisabled = computed(
    () => !isInteractive.value || (props.min !== undefined && (currentValue.value ?? Infinity) <= props.min),
)
const isIncrementDisabled = computed(
    () => !isInteractive.value || (props.max !== undefined && (currentValue.value ?? -Infinity) >= props.max),
)

// Computed classes
const inputSizeClass = computed(() => {
    if (isResponsive.value && props.size === InputSize.MD) return 'h-[44px] lg:h-[36px]'

    return props.size === InputSize.LG ? 'h-[44px]' : 'h-[36px]'
})

const stepButtonClass = [
    'flex',
    'items-center',
    'justify-center',
    'shrink-0',
    'w-[36px]',
    'text-icon-neutral-subtle',
    'transition-colors',
    'cursor-pointer',
    'hover:bg-background-neutral-subtler',
    'focus-visible:outline-none',
    'focus-visible:ring-2',
    'focus-visible:ring-inset',
    'focus-visible:ring-border-primary-brand-default',
    'disabled:opacity-disabled',
    'disabled:cursor-not-allowed',
    'disabled:hover:bg-transparent',
]

// Methods
const commit = (value: number | null) => {
    const result = value === null ? null : clamp(value)

    text.value = formatValue(result)
    isDirty.value = false

    if (result !== props.modelValue) emit('update:modelValue', result)
}

const stepBy = (direction: 1 | -1) => {
    if (!isInteractive.value) return

    const base = currentValue.value ?? 0
    const decimals = Math.max(countDecimals(props.step), countDecimals(base))

    // Rounding avoids float noise such as 0.1 + 0.2
    commit(Number((base + direction * props.step).toFixed(decimals)))
}

const runValidation = () => {
    if (!props.required || !props.validator) return

    emit('update:error', props.validator(props.modelValue) ?? '')
}

// Handlers
const handleFocus = () => {
    isFocused.value = true
}

const handleBlur = () => {
    isFocused.value = false
    commit(currentValue.value)

    if (validationMode.value === FormValidationMode.BLUR) {
        runValidation()
    }
}

const handleInput = (event: Event) => {
    if (!isInteractive.value) return

    const target = event.target as HTMLInputElement
    const cleaned = target.value.replace(/[^\d.,\-\s\u00A0\u202F]/g, '')

    text.value = cleaned
    isDirty.value = true
    target.value = cleaned
}

const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault()
        stepBy(event.key === 'ArrowUp' ? 1 : -1)
    } else if (event.key === 'Enter') {
        commit(currentValue.value)
    }
}

// Watchers
watch(
    () => [props.modelValue, props.locale, props.formatOptions] as const,
    ([value]) => {
        text.value = formatValue(value)
        isDirty.value = false
    },
    { immediate: true, deep: true },
)

watch(
    () => props.modelValue,
    (value) => {
        if (validationMode.value === FormValidationMode.BLUR && props.validator) {
            emit('update:error', props.validator(value) ?? '')
        }
    },
)
</script>
