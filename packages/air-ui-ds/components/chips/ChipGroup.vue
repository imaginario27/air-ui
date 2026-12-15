<template>
    <div role="group" :aria-label="ariaLabel" :class="['flex', 'flex-wrap', 'gap-2']">
        <Chip
            v-for="item in items"
            :key="item.value"
            :text="item.text"
            :icon="item.icon"
            :size
            :activeStyle
            :removable
            :disabled="disabled || item.disabled"
            :modelValue="isSelected(item.value)"
            @update:modelValue="toggle(item)"
            @remove="emit('remove', item)"
        />
    </div>
</template>

<script setup lang="ts">
// Props
const props = defineProps({
    items: {
        type: Array as PropType<ChipGroupItem[]>,
        default: () => [],
    },
    modelValue: {
        type: [String, Number, Array, null] as PropType<ChipGroupValue | ChipGroupValue[] | null>,
        default: null,
    },
    multiple: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    size: {
        type: String as PropType<ChipSize>,
        default: ChipSize.MD,
        validator: (value: ChipSize) => Object.values(ChipSize).includes(value),
    },
    activeStyle: {
        type: String as PropType<ChipActiveStyle>,
        default: ChipActiveStyle.PRIMARY_BRAND_FILLED,
        validator: (value: ChipActiveStyle) => Object.values(ChipActiveStyle).includes(value),
    },
    removable: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    disabled: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    ariaLabel: String as PropType<string>,
})

// Emits
const emit = defineEmits(['update:modelValue', 'remove'])

// Computed
const selectedValues = computed<ChipGroupValue[]>(() => {
    if (Array.isArray(props.modelValue)) return props.modelValue

    return props.modelValue === null ? [] : [props.modelValue]
})

// Methods
const isSelected = (value: ChipGroupValue) => selectedValues.value.includes(value)

const toggle = (item: ChipGroupItem) => {
    const selected = isSelected(item.value)

    if (props.multiple) {
        emit(
            'update:modelValue',
            selected
                ? selectedValues.value.filter((value) => value !== item.value)
                : [...selectedValues.value, item.value],
        )
        return
    }

    emit('update:modelValue', selected ? null : item.value)
}
</script>
