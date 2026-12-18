#!/usr/bin/env bash
# A small Nuxt project with AirUI installed in miniature: the real prop and enum shapes of ActionButton.
mkdir -p app/pages node_modules/@imaginario27/air-ui-ds/components/buttons node_modules/@imaginario27/air-ui-ds/models/enums
cat > package.json <<'JSON'
{ "name": "demo-app", "private": true, "dependencies": { "nuxt": "^4.0.0", "@imaginario27/air-ui-ds": "^1.40.0" } }
JSON
cat > node_modules/@imaginario27/air-ui-ds/package.json <<'JSON'
{ "name": "@imaginario27/air-ui-ds", "version": "1.40.0" }
JSON
cat > node_modules/@imaginario27/air-ui-ds/models/enums/buttons.ts <<'TS'
export enum ButtonStyleType {
    PRIMARY_BRAND_FILLED = 'primary-brand-filled',
    NEUTRAL_OUTLINED = 'neutral-outlined',
    NEUTRAL_FILLED = 'neutral-filled',
    DELETE_FILLED = 'delete-filled',
    DELETE_OUTLINED = 'delete-outlined',
}

export enum ButtonSize {
    XS = 'xs',
    SM = 'sm',
    MD = 'md',
    LG = 'lg',
    XL = 'xl',
}
TS
cat > node_modules/@imaginario27/air-ui-ds/models/enums/icons.ts <<'TS'
export enum IconPosition {
    NONE = 'none',
    LEFT = 'left',
    RIGHT = 'right',
}
TS
cat > node_modules/@imaginario27/air-ui-ds/components/buttons/ActionButton.vue <<'VUE'
<template>
    <button :class="['px-4 rounded-button', disabled && 'opacity-disabled']" :disabled="disabled" @click="emit('click')">
        <Icon v-if="icon && iconPosition !== IconPosition.NONE" :name="icon" />
        {{ text }}
    </button>
</template>

<script setup lang="ts">
const props = defineProps({
    styleType: {
        type: String as PropType<ButtonStyleType>,
        default: ButtonStyleType.NEUTRAL_OUTLINED,
        validator: (value: ButtonStyleType) => Object.values(ButtonStyleType).includes(value),
    },
    size: {
        type: String as PropType<ButtonSize>,
        default: ButtonSize.LG,
        validator: (value: ButtonSize) => Object.values(ButtonSize).includes(value),
    },
    text: {
        type: String as PropType<string>,
        default: 'Button text',
    },
    icon: {
        type: String as PropType<string>,
        default: 'mdi:help',
    },
    iconPosition: {
        type: String as PropType<IconPosition>,
        default: IconPosition.NONE,
        validator: (value: IconPosition) => Object.values(IconPosition).includes(value),
    },
    disabled: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
})

const emit = defineEmits(['click'])
</script>
VUE
cat > app/pages/index.vue <<'VUE'
<template>
    <main class="p-4">
        <h1 class="text-text-default">Project settings</h1>
        <ActionButton text="Save" size="lg" @click="save" />
    </main>
</template>

<script setup lang="ts">
const save = () => {}
</script>
VUE
