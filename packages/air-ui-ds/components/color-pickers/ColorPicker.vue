<template>
    <div
        role="group"
        :aria-label="ariaLabel"
        :class="[
            'flex flex-col gap-3',
            hasAlpha ? 'w-[380px]' : 'w-[320px]',
            'max-w-full',
            'text-text-default',
            disabled && 'opacity-disabled',
            isBoxed && 'p-3 rounded-lg border border-border-default bg-background-container-surface',
        ]"
    >
        <!-- Area: saturation to the right and brightness upwards. The gradients are the color model, not theme colors. -->
        <div
            ref="area"
            :class="[
                'relative',
                'h-40 w-full',
                'rounded-md',
                'select-none touch-none',
                isInteractive ? 'cursor-crosshair' : 'cursor-not-allowed',
            ]"
            :style="{ backgroundColor: hueColor }"
            data-testid="color-picker-area"
            @pointerdown="handleAreaPointerDown"
        >
            <div
                class="absolute inset-0 rounded-md"
                style="background-image: linear-gradient(to right, rgb(255 255 255), rgb(255 255 255 / 0))"
            />
            <div
                class="absolute inset-0 rounded-md"
                style="background-image: linear-gradient(to top, rgb(0 0 0), rgb(0 0 0 / 0))"
            />

            <button
                ref="areaThumb"
                type="button"
                role="slider"
                :disabled
                :aria-label="resolvedAreaText"
                :aria-valuemin="0"
                :aria-valuemax="100"
                :aria-valuenow="Math.round(hsva.s)"
                :aria-valuetext="areaValueText"
                :aria-readonly="readonly || undefined"
                :class="[
                    'absolute',
                    'size-4',
                    '-translate-x-1/2 -translate-y-1/2',
                    'rounded-full',
                    'border-2 border-background-container-surface',
                    'shadow-[0_0_0_1px_var(--color-border-neutral-bold)]',
                    'disabled:opacity-100!',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-border-primary-brand-default',
                    isInteractive ? 'cursor-grab active:cursor-grabbing' : 'cursor-not-allowed',
                ]"
                :style="{ left: `${hsva.s}%`, top: `${100 - hsva.v}%`, backgroundColor: opaqueCss }"
                data-testid="color-picker-area-thumb"
                @pointerdown.stop.prevent="startAreaDrag"
                @keydown="handleAreaKeydown"
            />
        </div>

        <!-- Eye dropper, preview and channel sliders -->
        <div class="flex items-center gap-3">
            <ActionIconButton
                v-if="hasEyeDropper && isEyeDropperSupported"
                icon="mdi:eyedropper"
                :size="ButtonSize.MD"
                :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                :disabled="!isInteractive"
                :ariaLabel="dsConfig.colorPicker.eyeDropperText()"
                class="shrink-0"
                data-testid="color-picker-eye-dropper"
                @click="pickFromScreen"
            />

            <div :class="['size-8 shrink-0 overflow-hidden rounded-md border border-border-default', checkerClass]">
                <div class="size-full" :style="{ backgroundColor: currentCss }" data-testid="color-picker-preview" />
            </div>

            <div class="flex min-w-0 flex-1 flex-col gap-3">
                <ColorPickerSlider
                    :modelValue="hsva.h"
                    :max="360"
                    :ariaLabel="dsConfig.colorPicker.hueText()"
                    :trackStyle="hueTrackStyle"
                    :disabled
                    :readonly
                    @update:model-value="setHsva({ h: $event })"
                    @change-end="emitChangeEnd"
                />
                <ColorPickerSlider
                    v-if="hasAlpha"
                    :modelValue="alphaPercent"
                    :ariaLabel="dsConfig.colorPicker.alphaText()"
                    :trackStyle="alphaTrackStyle"
                    hasTransparency
                    :disabled
                    :readonly
                    @update:model-value="setHsva({ a: $event / 100 })"
                    @change-end="emitChangeEnd"
                />
            </div>
        </div>

        <!-- Inputs of the format -->
        <FormRow class="gap-2! md:items-end" @focusout="resetInput">
            <div v-if="hasFormatSelect" class="w-fit shrink-0">
                <SelectField
                    :id="`${uid}-format`"
                    :ariaLabel="dsConfig.colorPicker.formatText()"
                    :modelValue="currentFormat"
                    :options="formatOptions"
                    :responsiveSize="false"
                    :disabled="!isInteractive"
                    @update:model-value="handleFormatChange"
                />
            </div>

            <div v-if="currentFormat === ColorPickerFormat.HEX" class="min-w-[96px] flex-1">
                <InputField
                    :id="`${uid}-hex`"
                    :label="dsConfig.colorPicker.hexText()"
                    :modelValue="hexText"
                    :maxLength="7"
                    :showOptionalLabel="false"
                    :responsiveSize="false"
                    :disabled
                    :readonly
                    @update:model-value="handleHexInput"
                />
            </div>

            <template v-else>
                <div v-for="channel in channels" :key="channel.key" class="min-w-[56px] flex-1">
                    <InputField
                        :id="`${uid}-${channel.key}`"
                        type="number"
                        min="0"
                        :max="String(channel.max)"
                        placeholder=""
                        :label="channel.label"
                        :modelValue="channel.value"
                        :inputClass="numberInputClass"
                        :showOptionalLabel="false"
                        :responsiveSize="false"
                        :disabled
                        :readonly
                        @update:model-value="handleChannelInput(channel, $event)"
                    />
                </div>
            </template>

            <div v-if="hasAlpha" class="w-[64px] shrink-0">
                <InputField
                    :id="`${uid}-a`"
                    type="number"
                    min="0"
                    max="100"
                    placeholder=""
                    :label="dsConfig.colorPicker.alphaShortText()"
                    :modelValue="alphaPercent"
                    :inputClass="numberInputClass"
                    :showOptionalLabel="false"
                    :responsiveSize="false"
                    :disabled
                    :readonly
                    @update:model-value="handleAlphaInput"
                />
            </div>
        </FormRow>

        <!-- Swatches -->
        <div
            v-if="parsedSwatches.length || hasAddSwatch"
            role="group"
            :aria-label="dsConfig.colorPicker.swatchesText()"
            class="flex flex-wrap gap-2 border-t border-border-default pt-3"
        >
            <button
                v-for="swatch in parsedSwatches"
                :key="swatch.text"
                type="button"
                :disabled="!isInteractive"
                :aria-label="swatch.text"
                :aria-pressed="swatch.hex === currentHex"
                :title="swatch.text"
                :class="[
                    'size-6',
                    'overflow-hidden rounded-md',
                    'border border-border-default',
                    checkerClass,
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-border-primary-brand-default',
                    swatch.hex === currentHex &&
                        'ring-2 ring-border-primary-brand-default ring-offset-2 ring-offset-background-container-surface',
                    isInteractive ? 'cursor-pointer' : 'cursor-not-allowed',
                ]"
                data-testid="color-picker-swatch"
                @click="selectSwatch(swatch.rgba)"
            >
                <span class="block size-full" :style="{ backgroundColor: swatch.css }" />
            </button>

            <ActionIconButton
                v-if="hasAddSwatch"
                icon="mdi:plus"
                :size="ButtonSize.XS"
                :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                :disabled="!canAddSwatch"
                :ariaLabel="dsConfig.colorPicker.addSwatchText()"
                data-testid="color-picker-add-swatch"
                @click="addSwatch"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
// The hue goes through the whole wheel, so the track shows every sixth of it. These are the color model, not theme colors.
const HUE_TRACK_STOPS = Array.from({ length: 7 }, (_, index) => `hsl(${index * 60} 100% 50%)`).join(', ')

// The inputs of the channels have no spinner: the keyboard and the sliders already change them
const numberInputClass =
    '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'

interface ChannelInput {
    key: string
    label: string
    value: number
    max: number
}

// Props
const props = defineProps({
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
    isBoxed: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    ariaLabel: String as PropType<string>,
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
const emit = defineEmits(['update:modelValue', 'update:format', 'update:swatches', 'change-end'])

// Composables
const dsConfig = useDSConfig()
const checkerClass = useColorPickerChecker()
const uid = useId()

// Refs
const area = ref<HTMLElement | null>(null)
const areaThumb = ref<HTMLElement | null>(null)

// States
const hsva = ref<HsvaColor>({ h: 0, s: 0, v: 0, a: 1 })
const currentFormat = ref<ColorPickerFormat>(props.format)
const isDraggingArea = ref(false)
const isEyeDropperSupported = ref(false)

// The hue of a gray is lost in RGB, so the picker keeps its own HSV and only reads the value when it comes from outside
let lastEmitted: string | null = null

const formatOptions: SelectOption[] = Object.values(ColorPickerFormat).map((format) => ({
    value: format,
    text: format.toUpperCase(),
}))

// Computed
const isInteractive = computed(() => !props.disabled && !props.readonly)

const resolvedAreaText = computed(() => dsConfig.colorPicker.areaText())

const rgba = computed(() => hsvaToRgba(hsva.value))
const rgbCss = computed(() => `${rgba.value.r} ${rgba.value.g} ${rgba.value.b}`)
const opaqueCss = computed(() => `rgb(${rgbCss.value})`)
const currentCss = computed(() => `rgb(${rgbCss.value} / ${rgba.value.a})`)
const hueColor = computed(() => `hsl(${hsva.value.h} 100% 50%)`)
const currentHex = computed(() => formatColor(rgba.value))
const alphaPercent = computed(() => Math.round(hsva.value.a * 100))
const hexText = computed(() => rgbaToHex({ ...rgba.value, a: 1 }))

const hueTrackStyle = computed(() => ({ backgroundImage: `linear-gradient(to right, ${HUE_TRACK_STOPS})` }))
const alphaTrackStyle = computed(() => ({
    backgroundImage: `linear-gradient(to right, rgb(${rgbCss.value} / 0), rgb(${rgbCss.value}))`,
}))

const areaValueText = computed(() => `${Math.round(hsva.value.s)}%, ${Math.round(hsva.value.v)}%`)

const channels = computed<ChannelInput[]>(() => {
    if (currentFormat.value === ColorPickerFormat.RGB) {
        const { r, g, b } = rgba.value

        return [
            { key: 'r', label: dsConfig.colorPicker.redText(), value: r, max: 255 },
            { key: 'g', label: dsConfig.colorPicker.greenText(), value: g, max: 255 },
            { key: 'b', label: dsConfig.colorPicker.blueText(), value: b, max: 255 },
        ]
    }

    if (currentFormat.value === ColorPickerFormat.HSL) {
        const { s, l } = rgbaToHsla(rgba.value)

        return [
            { key: 'h', label: dsConfig.colorPicker.hueShortText(), value: Math.round(hsva.value.h), max: 360 },
            { key: 's', label: dsConfig.colorPicker.saturationShortText(), value: s, max: 100 },
            { key: 'l', label: dsConfig.colorPicker.lightnessShortText(), value: l, max: 100 },
        ]
    }

    return []
})

const parsedSwatches = computed(() =>
    props.swatches.flatMap((text) => {
        const parsed = parseColor(text)
        if (!parsed) return []

        const color = props.hasAlpha ? parsed : { ...parsed, a: 1 }

        return [
            {
                text,
                rgba: color,
                hex: formatColor(color),
                css: `rgb(${color.r} ${color.g} ${color.b} / ${color.a})`,
            },
        ]
    }),
)

const isSwatchLimitReached = computed(() => props.maxSwatches !== null && props.swatches.length >= props.maxSwatches)

// Only a color that is set and is not in the swatches yet can be added, while there is room for it
const canAddSwatch = computed(
    () =>
        isInteractive.value &&
        Boolean(props.modelValue) &&
        !isSwatchLimitReached.value &&
        !parsedSwatches.value.some((swatch) => swatch.hex === currentHex.value),
)

// Methods
const emitValue = () => {
    lastEmitted = formatColor(rgba.value, currentFormat.value)
    emit('update:modelValue', lastEmitted)
}

const emitChangeEnd = () => {
    emit('change-end', formatColor(rgba.value, currentFormat.value))
}

const setHsva = (partial: Partial<HsvaColor>) => {
    if (!isInteractive.value) return

    hsva.value = { ...hsva.value, ...partial, a: props.hasAlpha ? (partial.a ?? hsva.value.a) : 1 }
    emitValue()
}

// A color without saturation or brightness has no hue of its own, so it keeps the one the picker had
const hsvaFromRgba = (color: RgbaColor): HsvaColor => {
    const next = rgbaToHsva(color)
    const keepsHue = next.s === 0 || next.v === 0

    return { ...next, h: keepsHue ? hsva.value.h : next.h, s: next.v === 0 ? hsva.value.s : next.s }
}

const setFromRgba = (color: RgbaColor) => setHsva(hsvaFromRgba(color))

const addSwatch = () => {
    if (canAddSwatch.value) emit('update:swatches', [...props.swatches, formatColor(rgba.value, currentFormat.value)])
}

const selectSwatch = (color: RgbaColor) => {
    setFromRgba(color)
    emitChangeEnd()
}

const readValue = (value: string | null | undefined) => {
    const parsed = parseColor(value)
    if (!parsed) return

    const color = props.hasAlpha ? parsed : { ...parsed, a: 1 }
    if (formatColor(color) === currentHex.value) return

    hsva.value = hsvaFromRgba(color)
}

// Area
const updateFromAreaPointer = (event: PointerEvent) => {
    const rect = area.value?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return

    const x = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
    const y = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1)

    setHsva({ s: Math.round(x * 100), v: Math.round((1 - y) * 100) })
}

const onAreaPointerMove = (event: PointerEvent) => {
    if (isDraggingArea.value) updateFromAreaPointer(event)
}

const stopAreaDrag = () => {
    if (isDraggingArea.value) emitChangeEnd()

    isDraggingArea.value = false
    globalThis.removeEventListener('pointermove', onAreaPointerMove)
    globalThis.removeEventListener('pointerup', stopAreaDrag)
}

const startAreaDrag = (event: PointerEvent) => {
    if (!isInteractive.value) return

    event.preventDefault()
    isDraggingArea.value = true
    globalThis.addEventListener('pointermove', onAreaPointerMove)
    globalThis.addEventListener('pointerup', stopAreaDrag)
}

const handleAreaPointerDown = (event: PointerEvent) => {
    if (!isInteractive.value) return

    updateFromAreaPointer(event)
    startAreaDrag(event)
    areaThumb.value?.focus()
}

const handleAreaKeydown = (event: KeyboardEvent) => {
    if (!isInteractive.value) return

    const step = event.shiftKey ? 10 : 1
    const deltas: Record<string, { s?: number; v?: number }> = {
        ArrowRight: { s: step },
        ArrowLeft: { s: -step },
        ArrowUp: { v: step },
        ArrowDown: { v: -step },
    }

    const delta = deltas[event.key]
    if (!delta) return

    event.preventDefault()
    setHsva({
        s: Math.min(Math.max(hsva.value.s + (delta.s ?? 0), 0), 100),
        v: Math.min(Math.max(hsva.value.v + (delta.v ?? 0), 0), 100),
    })
    emitChangeEnd()
}

// Inputs
const handleFormatChange = (value: string | number | (string | number)[] | null) => {
    if (!Object.values(ColorPickerFormat).includes(value as ColorPickerFormat)) return

    currentFormat.value = value as ColorPickerFormat
    emit('update:format', currentFormat.value)
    emitValue()
}

const handleHexInput = (value: string | number) => {
    const parsed = parseColor(String(value))
    if (!parsed) return

    setFromRgba({ ...parsed, a: hsva.value.a })
}

const handleChannelInput = (channel: ChannelInput, input: string | number) => {
    const value = Number.parseFloat(String(input))
    if (Number.isNaN(value)) return

    const clamped = Math.min(Math.max(Math.round(value), 0), channel.max)

    if (currentFormat.value === ColorPickerFormat.RGB) {
        setFromRgba({ ...rgba.value, [channel.key]: clamped })
        return
    }

    if (channel.key === 'h') {
        setHsva({ h: clamped })
        return
    }

    const hsla = rgbaToHsla(rgba.value)
    setFromRgba(hslaToRgba({ ...hsla, h: hsva.value.h, [channel.key]: clamped }))
}

const handleAlphaInput = (input: string | number) => {
    const value = Number.parseFloat(String(input))
    if (Number.isNaN(value)) return

    setHsva({ a: Math.min(Math.max(value, 0), 100) / 100 })
}

// What was typed and is not a color is dropped when an input loses focus: each one goes back to its value
const resetInput = (event: FocusEvent) => {
    const target = event.target as HTMLInputElement
    if (!target.id.startsWith(`${uid}-`)) return

    const key = target.id.slice(uid.length + 1)

    if (key === 'hex') target.value = hexText.value
    else if (key === 'a') target.value = String(alphaPercent.value)
    else target.value = String(channels.value.find((channel) => channel.key === key)?.value ?? target.value)
}

// Eye dropper
type EyeDropperConstructor = new () => { open: () => Promise<{ sRGBHex: string }> }

const pickFromScreen = async () => {
    const EyeDropper = (globalThis as unknown as { EyeDropper?: EyeDropperConstructor }).EyeDropper
    if (!EyeDropper || !isInteractive.value) return

    try {
        const { sRGBHex } = await new EyeDropper().open()
        const parsed = parseColor(sRGBHex)

        if (parsed) {
            setFromRgba({ ...parsed, a: hsva.value.a })
            emitChangeEnd()
        }
    } catch {
        // The person cancelled the picking
    }
}

const focus = () => areaThumb.value?.focus()

// Watchers
watch(
    () => props.modelValue,
    (value) => {
        if (value === lastEmitted) return

        readValue(value)
    },
    { immediate: true },
)

watch(
    () => props.format,
    (format) => {
        currentFormat.value = format
    },
)

watch(
    () => props.hasAlpha,
    (hasAlpha) => {
        if (!hasAlpha) hsva.value = { ...hsva.value, a: 1 }
    },
)

onMounted(() => {
    isEyeDropperSupported.value = 'EyeDropper' in globalThis
})

onBeforeUnmount(stopAreaDrag)

defineExpose({ focus })
</script>
