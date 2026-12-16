<template>
    <DatePickerField
        v-if="isDateType"
        :id
        :type="datePickerType"
        :label
        :ariaLabel
        :helpText
        :helpTextPosition
        :icon
        :size
        :modelValue="dateValue"
        :placeholder
        :validator
        :error
        :min
        :max
        :locale
        :displayFormat
        :hasDateTimeSegments
        :hourFormat
        :hasSeconds
        :readonly
        :disabled
        :required
        :showOptionalLabel
        :optionalLabel
        :transparent
        :autoFlip
        :glowColorMode
        :glowTrigger
        :glowType
        :glowOpacity
        :glowSize
        @update:model-value="handleDateUpdate"
        @update:error="emit('update:error', $event)"
    />

    <TimePickerField
        v-else-if="isTimeType"
        :id
        :label
        :ariaLabel
        :helpText
        :helpTextPosition
        :icon
        :size
        :modelValue="dateValue"
        :placeholder
        :validator
        :error
        :min
        :max
        :locale
        :hasDateTimeSegments
        :hourFormat
        :hasSeconds
        :readonly
        :disabled
        :required
        :showOptionalLabel
        :optionalLabel
        :transparent
        :autoFlip
        :glowColorMode
        :glowTrigger
        :glowType
        :glowOpacity
        :glowSize
        @update:model-value="handleDateUpdate"
        @update:error="emit('update:error', $event)"
    />

    <div v-else :class="['flex flex-col', 'w-full', 'gap-2']">
        <div v-if="label" class="w-full flex gap-2 justify-between">
            <!-- Label -->
            <label
                v-if="label"
                :for="id"
                :class="['text-sm', 'font-semibold', 'text-left', hasError && 'text-text-error']"
            >
                {{ label }}
                <span v-if="!required && showOptionalLabel" class="font-normal text-text-neutral-subtler">
                    {{ optionalLabelText }}
                </span>
            </label>
            <NavLink v-if="linkText && linkUrl" :text="linkText" :to="linkUrl" textClass="font-normal" />
        </div>

        <!-- Help Text (top) -->
        <HelpText v-if="helpTextPosition === Position.TOP" :text="helpText" :error="error" />

        <!-- Input Container -->
        <div
            :class="[
                'flex gap-2',
                'items-center',
                'border',
                'rounded-md',
                'transition-all',
                'text-text-default',
                type === 'color' ? 'px-1.5' : [icon ? 'pl-3' : 'pl-4', resolvedSuffixIcon ? 'pr-3' : 'pr-4'],
                inputSizeClass,
                type === 'color' && 'w-fit',
                hasError ? 'border-border-error text-text-error' : 'border-border-default',
                isFocused && 'ring-2 focus-within:ring-inset focus-within:ring-border-primary-brand-default',
                disabled ? 'bg-background-neutral-disabled' : !transparent && 'bg-background-field',
                disabled && 'cursor-not-allowed',
                ...glowClass,
            ]"
        >
            <!-- Icon -->
            <Icon v-if="icon" :name="icon" iconClass="text-icon-neutral-subtler" />

            <!-- Input -->
            <input
                :id
                :type="props.type === 'password' ? passwordInputType : props.type"
                :aria-label="!label ? ariaLabel : undefined"
                :placeholder
                :value="modelValue"
                :maxlength="maxLength"
                :readonly
                :autocomplete
                :autofocus
                :disabled
                :required
                :aria-required="required ? 'true' : undefined"
                :class="[
                    'w-full',
                    'outline-none',
                    'bg-transparent',
                    'text-sm',
                    'placeholder-text-neutral-subtler',
                    type === 'color' && [
                        '!w-[28px] !h-[24px] border-0 hover:cursor-pointer',
                        '[&::-webkit-color-swatch-wrapper]:p-0',
                        '[&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-0',
                        '[&::-moz-color-swatch]:rounded-md [&::-moz-color-swatch]:border-0',
                    ],
                    disabled && 'cursor-not-allowed',
                    inputClass,
                ]"
                v-bind="{
                    ...dynamicProps,
                }"
                @focus="handleFocus"
                @blur="handleBlur"
                @input="handleInput"
            />

            <!-- Color info -->
            <input
                v-if="type === 'color'"
                :value="colorText"
                type="text"
                maxlength="7"
                placeholder="#000000"
                :aria-label="label ?? ariaLabel"
                :readonly
                :disabled
                :class="[
                    'w-18',
                    'outline-none',
                    'bg-transparent',
                    'text-sm',
                    'placeholder-text-neutral-subtler',
                    disabled && 'cursor-not-allowed',
                ]"
                @focus="handleColorTextFocus"
                @blur="handleColorTextBlur"
                @input="handleColorTextInput"
            />

            <!-- Suffix Icon (clickable) -->
            <button
                v-if="resolvedSuffixIcon"
                type="button"
                :aria-label="resolvedSuffixActionAriaLabel"
                :class="[
                    'text-icon-default',
                    'hover:text-icon-neutral-subtle',
                    'focus:outline-none',
                    'transition-colors',
                    'cursor-pointer',
                    'h-[20px]',
                ]"
                @click="handleSuffixClick"
            >
                <Icon :name="resolvedSuffixIcon" />
            </button>

            <!-- Show / Hide password -->
            <button
                v-if="!resolvedSuffixIcon && type === 'password' && hasShowPasswordButton"
                type="button"
                :aria-label="resolvedTogglePasswordAriaLabel"
                :class="[
                    'text-icon-default',
                    'hover:text-icon-neutral-subtle',
                    'focus:outline-none',
                    'transition-colors',
                    'cursor-pointer',
                    'h-[20px]',
                ]"
                @click="() => (showPassword = !showPassword)"
            >
                <Icon :name="showPassword ? 'mdi:eye-off-outline' : 'mdi:eye-outline'" />
            </button>

            <!-- Error Icon -->
            <Icon v-if="hasError && !resolvedSuffixIcon" name="mdi:alert-circle-outline" iconClass="text-icon-error" />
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
    type: {
        type: String as PropType<AllowedInputType>,
        default: 'text',
    },
    placeholder: {
        type: String as PropType<string>,
        default: 'Placeholder',
    },
    helpText: String as PropType<string>,
    helpTextPosition: {
        type: String as PropType<Position>,
        default: Position.BOTTOM,
        validator: (value: Position) => Object.values(Position).includes(value),
    },
    autoFlip: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    icon: String as PropType<string>,
    suffixIcon: String as PropType<string>,
    linkText: String as PropType<string>,
    linkUrl: String as PropType<string>,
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
        type: [String, Number, null] as PropType<string | number | null>,
        default: '',
    },
    validator: {
        type: Function as PropType<(value: unknown) => string | null>,
        default: () => null,
    },
    error: {
        type: String as PropType<string>,
        default: '',
    },
    maxLength: {
        type: Number as PropType<number>,
        required: false,
    },
    filterAlphabetic: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    permitNegativeNumber: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    hasShowPasswordButton: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    locale: {
        type: String as PropType<string>,
        default: 'en-US',
    },
    displayFormat: Object as PropType<Intl.DateTimeFormatOptions>,
    hasDateTimeSegments: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    hourFormat: {
        type: String as PropType<HourFormat>,
        validator: (value: HourFormat) => Object.values(HourFormat).includes(value),
    },
    hasSeconds: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    min: String as PropType<string>,
    max: String as PropType<string>,
    step: String as PropType<string>,
    pattern: String as PropType<string>,
    readonly: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    autocomplete: {
        type: String as PropType<string>,
        default: 'off',
    },
    autofocus: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    disabled: {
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
    suffixActionAriaLabel: String as PropType<string>,
    togglePasswordAriaLabel: String as PropType<string>,
})

// Emits
const emit = defineEmits(['update:modelValue', 'update:error', 'click:suffix'])

// States
const isFocused = ref(false)
const showPassword = ref(false)
const colorText = ref(String(props.modelValue ?? ''))
const isEditingColorText = ref(false)

// Composables
const validationMode = useInjectedValidationMode()
const dsConfig = useDSConfig()
const resolvedSuffixActionAriaLabel = computed(() => props.suffixActionAriaLabel ?? dsConfig.forms.suffixActionText())
const resolvedTogglePasswordAriaLabel = computed(
    () => props.togglePasswordAriaLabel ?? dsConfig.forms.togglePasswordVisibilityText(),
)

// Computed States
const hasError = computed(() => props.error !== '')

const optionalLabelText = computed(() => props.optionalLabel ?? dsConfig.forms.optionalLabelText())

const passwordInputType = computed(() => {
    if (props.type !== 'password') return props.type
    return showPassword.value ? 'text' : 'password'
})

const resolvedSuffixIcon = computed(() => {
    if (props.type !== 'color') return props.suffixIcon
    return props.modelValue && !props.disabled && !props.readonly ? (props.suffixIcon ?? 'mdi:close') : undefined
})

// Date, month, week and date and time types are delegated to DatePickerField, and time to TimePickerField
const isDateType = computed(() => ['date', 'month', 'week', 'datetime-local'].includes(props.type))
const isTimeType = computed(() => props.type === 'time')
const datePickerType = computed(() => props.type as DatePickerType)
const dateValue = computed(() => (props.modelValue === null ? null : String(props.modelValue)))

const handleDateUpdate = (value: unknown) => {
    emit('update:modelValue', (value as string | null) ?? '')
}

// Glow
const { glowClass } = useFieldGlow(props, hasError)

// Computed classes
const isResponsive = computed(() => props.responsiveSize ?? dsConfig.forms.responsiveSize)

const inputSizeClass = computed(() => {
    if (isResponsive.value && props.size === InputSize.MD) return 'h-[44px] lg:h-[36px]'

    const sizeVariant = {
        [InputSize.MD]: 'h-[36px]',
        [InputSize.LG]: 'h-[44px]',
    }
    return sizeVariant[props.size as InputSize] || 'h-[36px]'
})

// Handlers
const handleFocus = () => {
    isFocused.value = true
}

const handleBlur = () => {
    isFocused.value = false

    if (validationMode.value === FormValidationMode.BLUR) {
        runValidation()
    }
}

const handleInput = (event: Event) => {
    if (props.disabled) return

    const target = event.target as HTMLInputElement
    let value = target.value

    // Apply filtering + autoformatting for phone type field
    if (props.pattern && props.type === 'tel') {
        // Remove all non-digit characters
        const rawValue = value.replace(/\D/g, '').slice(0, 10)

        // Autoformat: XXX-XXX-XXXX
        if (rawValue.length <= 3) {
            value = rawValue
        } else if (rawValue.length <= 6) {
            value = `${rawValue.slice(0, 3)}-${rawValue.slice(3)}`
        } else {
            value = `${rawValue.slice(0, 3)}-${rawValue.slice(3, 6)}-${rawValue.slice(6, 10)}`
        }
    }

    // Apply optional filtering
    if (props.filterAlphabetic) {
        value = filterAlphabetic(value)
        target.value = value
    }

    // Enforce non-negative numbers if applicable
    if (props.type === 'number') {
        let numericValue = Number.parseFloat(value)

        // Empty or incomplete input (e.g. "" or "-"): keep it as typed so the field can be cleared
        if (Number.isNaN(numericValue)) {
            emit('update:modelValue', value)
            return
        }

        // Enforce min/max manually if provided. The typed text is only rewritten
        // when clamped, so partial decimals like "1." are not reformatted.
        const min = props.min === undefined ? undefined : Number.parseFloat(props.min)
        const max = props.max === undefined ? undefined : Number.parseFloat(props.max)

        if (min !== undefined && numericValue < min) {
            numericValue = min
            value = numericValue.toString()
            target.value = value
        }

        if (max !== undefined && numericValue > max) {
            numericValue = max
            value = numericValue.toString()
            target.value = value
        }

        // Prevent negative numbers if not permitted
        if (!props.permitNegativeNumber && numericValue < 0) {
            value = '0'
            target.value = value
        }
    }

    // Emit the updated value to the parent
    emit('update:modelValue', value)
}

const normalizeHex = (text: string) => {
    const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(text.trim())
    if (!match) return null
    const raw = match[1] ?? ''
    const digits = raw.length === 3 ? [...raw].map((char) => char + char).join('') : raw
    return `#${digits.toLowerCase()}`
}

const COLOR_TEXT_DEBOUNCE_MS = 600
let colorTextTimer: ReturnType<typeof setTimeout> | undefined

const commitColorText = () => {
    clearTimeout(colorTextTimer)
    const hex = normalizeHex(colorText.value)
    if (hex) emit('update:modelValue', hex)
    else if (colorText.value.trim() === '') emit('update:modelValue', '')
}

const handleColorTextInput = (event: Event) => {
    colorText.value = (event.target as HTMLInputElement).value
    clearTimeout(colorTextTimer)
    colorTextTimer = setTimeout(commitColorText, COLOR_TEXT_DEBOUNCE_MS)
}

const handleColorTextBlur = () => {
    commitColorText()
    isEditingColorText.value = false
    colorText.value = String(props.modelValue ?? '')
    handleBlur()
}

const handleColorTextFocus = () => {
    isEditingColorText.value = true
    handleFocus()
}

onBeforeUnmount(() => clearTimeout(colorTextTimer))

const handleSuffixClick = () => {
    if (props.type === 'color') emit('update:modelValue', '')
    emit('click:suffix')
}

const runValidation = () => {
    if (!props.required || !props.validator) return

    const result = props.validator(props.modelValue)

    emit('update:error', result ?? '')
}

// Watchers
watch(
    () => props.modelValue,
    (value) => {
        if (!isEditingColorText.value) colorText.value = String(value ?? '')
        if (validationMode.value === FormValidationMode.BLUR && props.validator) {
            const result = props.validator(value)
            emit('update:error', result ?? '')
        }
    },
)

// Props for the dynamic component
const dynamicProps = computed(() => {
    const specificFields = ['number', 'date', 'datetime-local', 'time', 'month', 'week']

    if (specificFields.includes(props.type)) {
        return {
            type: props.type,
            placeholder: props.placeholder,
            min: props.min,
            max: props.max,
            step: props.step,
            pattern: props.pattern,
        }
    } else if (props.type === 'tel') {
        return {
            pattern: props.pattern,
        }
    } else {
        return {}
    }
})
</script>
