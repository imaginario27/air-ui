<template>
    <div
        :class="[
            'inline-flex',
            'items-center',
            'w-fit',
            'border',
            'rounded-full',
            'font-medium',
            sizeConfig.container,
            'transition-colors',
            'duration-200',
            stateClass,
            removable && 'pr-1',
            disabled && 'opacity-disabled cursor-not-allowed',
        ]"
    >
        <!-- Toggle -->
        <button
            type="button"
            :aria-pressed="modelValue"
            :disabled
            :class="[
                'inline-flex',
                'items-center',
                'gap-1.5',
                'h-full',
                'rounded-full',
                'whitespace-nowrap',
                'outline-none',
                'focus-visible:ring-2',
                'focus-visible:ring-inset',
                'focus-visible:ring-border-primary-brand-default',
                removable ? sizeConfig.togglePaddingRemovable : sizeConfig.togglePadding,
                disabled ? 'cursor-not-allowed' : 'cursor-pointer',
            ]"
            @click="toggle"
        >
            <Icon v-if="icon" :name="icon" :size="sizeConfig.icon" :iconClass="iconColorClass" />
            {{ text }}
        </button>

        <!-- Remove -->
        <button
            v-if="removable"
            type="button"
            :aria-label="resolvedRemoveAriaLabel"
            :disabled
            :class="[
                'flex',
                'items-center',
                'justify-center',
                'h-full',
                sizeConfig.removeWidth,
                'rounded-full',
                'outline-none',
                'hover:opacity-75',
                'focus-visible:ring-2',
                'focus-visible:ring-inset',
                'focus-visible:ring-border-primary-brand-default',
                disabled ? 'cursor-not-allowed' : 'cursor-pointer',
            ]"
            @click="emit('remove')"
        >
            <Icon name="mdi:close" :size="sizeConfig.icon" :iconClass="iconColorClass" />
        </button>
    </div>
</template>

<script setup lang="ts">
// Props
const props = defineProps({
    text: {
        type: String as PropType<string>,
        default: 'Chip',
    },
    icon: String as PropType<string>,
    modelValue: {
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
    removeAriaLabel: String as PropType<string>,
})

// Emits
const emit = defineEmits(['update:modelValue', 'remove'])

// Composables
const dsConfig = useDSConfig()

// Computed
const resolvedRemoveAriaLabel = computed(
    () => props.removeAriaLabel ?? `${dsConfig.actions.removeText()} ${props.text}`,
)

// Computed classes
const sizeConfig = computed(() => {
    const variant = {
        [ChipSize.SM]: {
            container: 'h-[24px] text-xs',
            togglePadding: 'px-2.5',
            togglePaddingRemovable: 'pl-2.5 pr-1',
            removeWidth: 'w-[22px]',
            icon: IconSize.XS,
        },
        [ChipSize.MD]: {
            container: 'h-[32px] text-sm',
            togglePadding: 'px-3',
            togglePaddingRemovable: 'pl-3 pr-1',
            removeWidth: 'w-[28px]',
            icon: IconSize.SM,
        },
        [ChipSize.LG]: {
            container: 'h-[40px] text-base',
            togglePadding: 'px-4',
            togglePaddingRemovable: 'pl-4 pr-1',
            removeWidth: 'w-[34px]',
            icon: IconSize.MD,
        },
    }

    return variant[props.size as ChipSize] || variant[ChipSize.MD]
})

const stateClass = computed(() => {
    if (props.modelValue) {
        const activeVariant: Record<ChipActiveStyle, string> = {
            [ChipActiveStyle.PRIMARY_BRAND_FILLED]:
                'bg-background-primary-brand-default border-border-primary-brand-default',
            [ChipActiveStyle.SECONDARY_BRAND_FILLED]:
                'bg-background-secondary-brand-default border-border-secondary-brand',
            [ChipActiveStyle.NEUTRAL_FILLED]: 'bg-background-neutral-bold border-border-neutral-bold',
        }

        return [
            activeVariant[props.activeStyle as ChipActiveStyle] || activeVariant[ChipActiveStyle.PRIMARY_BRAND_FILLED],
            'text-text-neutral-on-filled',
        ]
    }

    return [
        'border-border-default',
        'text-text-neutral-subtle',
        !props.disabled && 'hover:bg-background-neutral-subtler',
    ]
})

const iconColorClass = computed(() => (props.modelValue ? '!text-text-neutral-on-filled' : '!text-icon-neutral-subtle'))

// Handlers
const toggle = () => {
    if (props.disabled) return

    emit('update:modelValue', !props.modelValue)
}
</script>
