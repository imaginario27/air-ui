<template>
    <div
        :role
        :aria-live="type === ToastType.ERROR ? 'assertive' : 'polite'"
        aria-atomic="true"
        :class="[
            'relative w-full overflow-hidden',
            'flex items-start gap-3 p-3',
            'rounded-lg border shadow-lg',
            'text-sm leading-5',
            containerClass,
            toast.options.closeOnClick !== false && 'cursor-pointer',
            toast.options.toastClass,
        ]"
        @click="onClick"
        @keydown.esc.stop="close"
        @mouseenter="pause"
        @mouseleave="resume"
        @focusin="pause"
        @focusout="resume"
    >
        <Icon v-if="iconName" :name="iconName" :iconClass="['shrink-0', iconColorClass]" />

        <div class="min-w-0 flex-1 break-words">
            <p v-if="toast.options.title" class="font-semibold">
                {{ toast.options.title }}
            </p>
            <ToastContentRenderer />

            <div v-if="toast.options.buttons?.length" class="mt-1 flex flex-wrap gap-x-6">
                <component
                    :is="button.actionType === ButtonActionType.LINK ? NuxtLink : 'button'"
                    v-for="(button, index) in toast.options.buttons"
                    :key="`button-${index}`"
                    v-bind="buttonAttributes(button)"
                    :class="[
                        'flex h-[32px] items-center gap-2 rounded text-nowrap text-sm font-semibold outline-none',
                        'hover:opacity-75',
                        'focus-visible:ring-2 focus-visible:ring-border-primary-brand-default',
                        buttonColorClass,
                        button.disabled && 'opacity-disabled pointer-events-none',
                    ]"
                    @click="onButtonClick(button)"
                >
                    <Icon
                        v-if="button.icon && button.iconPosition === IconPosition.LEFT"
                        :name="button.icon"
                        :iconClass="buttonColorClass"
                    />
                    <span>{{ button.text }}</span>
                    <Icon
                        v-if="button.icon && button.iconPosition === IconPosition.RIGHT"
                        :name="button.icon"
                        :iconClass="buttonColorClass"
                    />
                </component>
            </div>
        </div>

        <button
            v-if="toast.options.closeButton !== false"
            type="button"
            :aria-label="dsConfig.actions.closeText()"
            :class="[
                'shrink-0 rounded outline-none hover:opacity-75',
                'focus-visible:ring-2 focus-visible:ring-border-primary-brand-default',
                iconColorClass,
            ]"
            @click.stop="close"
        >
            <Icon name="mdi:close" :size="IconSize.SM" :iconClass="iconColorClass" />
        </button>

        <div v-if="showProgress" class="absolute bottom-0 left-0 h-1 w-full">
            <div :class="['absolute inset-0 opacity-25', progressClass]" />
            <div ref="progressBar" :class="['toast-progress', 'absolute inset-0 origin-left', progressClass]" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { h, isVNode } from 'vue'
import { NuxtLink } from '#components'

const props = defineProps({
    toast: {
        type: Object as PropType<DSToast>,
        required: true,
    },
})

const emit = defineEmits(['close'])

const dsConfig = useDSConfig()

const isPaused = ref(false)
const progressBar = ref<HTMLElement | null>(null)
let progressAnimation: Animation | undefined
let remaining = 0
let startedAt = 0
let timer: ReturnType<typeof setTimeout> | undefined

const type = computed(() => props.toast.type)

const theme = computed(() => {
    const value = props.toast.options.theme ?? ToastTheme.BOLD

    return value === 'colored' ? ToastTheme.BOLD : (value as ToastTheme)
})

const isFilled = computed(() => theme.value === ToastTheme.BOLD)

const role = computed(() => props.toast.options.role ?? (type.value === ToastType.ERROR ? 'alert' : 'status'))

const autoClose = computed(() => props.toast.options.autoClose)

const showProgress = computed(
    () => typeof autoClose.value === 'number' && autoClose.value > 0 && props.toast.options.hideProgressBar !== true,
)

const iconName = computed(() => {
    const icon = props.toast.options.icon
    if (icon === false) return null
    if (typeof icon === 'string') return icon

    const mapped = (props.toast.options.iconMap as Record<string, string | undefined> | undefined)?.[type.value]
    if (mapped) return mapped

    const variant: Record<ToastType, string | null> = {
        [ToastType.SUCCESS]: 'mdi:check-circle-outline',
        [ToastType.ERROR]: 'mdi:close-octagon-outline',
        [ToastType.WARNING]: 'mdi:alert-outline',
        [ToastType.INFO]: 'mdi:information-outline',
        [ToastType.DEFAULT]: null,
    }
    return variant[type.value] ?? null
})

const useGradient = computed(() => props.toast.options.useGradientBackground === true)

// Class names stay literal so Tailwind can detect them
const g = (solid: string, gradient: string) => (useGradient.value ? gradient : solid)

const containerClass = computed(() => {
    if (theme.value === ToastTheme.BOLD) {
        const filled: Record<ToastType, string> = {
            [ToastType.SUCCESS]: `${g('bg-background-success-bold', 'bg-linear-to-br from-background-success-bold to-background-success-bold/75')} border-border-success-bold`,
            [ToastType.ERROR]: `${g('bg-background-danger-bold', 'bg-linear-to-br from-background-danger-bold to-background-danger-bold/75')} border-border-danger-bold`,
            [ToastType.WARNING]: `${g('bg-background-warning-bold', 'bg-linear-to-br from-background-warning-bold to-background-warning-bold/75')} border-border-warning-bold`,
            [ToastType.INFO]: `${g('bg-background-info-bold', 'bg-linear-to-br from-background-info-bold to-background-info-bold/75')} border-border-info-bold`,
            [ToastType.DEFAULT]: `${g('bg-background-neutral-filled-hover', 'bg-linear-to-br from-background-neutral-filled-hover to-background-neutral-filled-hover/75')} border-background-neutral-filled-hover`,
        }
        return [filled[type.value], 'text-text-neutral-on-filled']
    }

    if (theme.value === ToastTheme.SOFT) {
        const soft: Record<ToastType, string> = {
            [ToastType.SUCCESS]: `${g('bg-background-success-subtler', 'bg-linear-to-br from-background-success-subtler to-background-success-subtlest')} border-border-success text-text-success`,
            [ToastType.ERROR]: `${g('bg-background-danger-subtler', 'bg-linear-to-br from-background-danger-subtler to-background-danger-subtlest')} border-border-danger text-text-danger`,
            [ToastType.WARNING]: `${g('bg-background-warning-subtler', 'bg-linear-to-br from-background-warning-subtler to-background-warning-subtlest')} border-border-warning text-text-warning-on-bg`,
            [ToastType.INFO]: `${g('bg-background-info-subtler', 'bg-linear-to-br from-background-info-subtler to-background-info-subtlest')} border-border-info text-text-info`,
            [ToastType.DEFAULT]: `${g('bg-background-neutral-subtler', 'bg-linear-to-br from-background-neutral-subtler to-background-neutral-subtlest')} border-border-default text-text-default`,
        }
        return soft[type.value]
    }

    // `.dark` re-applies the dark token set to this element, so the toast stays dark in light mode too
    if (theme.value === ToastTheme.DARK) {
        return [
            'dark text-text-default border-border-default',
            g(
                'bg-background-container-surface',
                'bg-linear-to-br from-background-container-surface to-background-surface',
            ),
        ]
    }

    const border: Record<ToastType, string> = {
        [ToastType.SUCCESS]: 'border-border-success',
        [ToastType.ERROR]: 'border-border-danger',
        [ToastType.WARNING]: 'border-border-warning',
        [ToastType.INFO]: 'border-border-info',
        [ToastType.DEFAULT]: 'border-border-default',
    }
    return [
        'text-text-default',
        g('bg-background-surface', 'bg-linear-to-br from-background-surface to-background-container-surface'),
        border[type.value],
    ]
})

const iconColorClass = computed(() => {
    if (isFilled.value) return '!text-text-neutral-on-filled'

    const variant: Record<ToastType, string> = {
        [ToastType.SUCCESS]: '!text-icon-success',
        [ToastType.ERROR]: '!text-icon-danger',
        [ToastType.WARNING]: '!text-icon-warning-on-bg',
        [ToastType.INFO]: '!text-icon-info',
        [ToastType.DEFAULT]: '!text-icon-neutral-subtle',
    }
    return variant[type.value]
})

const buttonColorClass = computed(() => {
    if (theme.value !== ToastTheme.LIGHT) return ''

    const variant: Record<ToastType, string> = {
        [ToastType.SUCCESS]: 'text-text-success',
        [ToastType.ERROR]: 'text-text-danger',
        [ToastType.WARNING]: 'text-text-warning-on-bg',
        [ToastType.INFO]: 'text-text-info',
        [ToastType.DEFAULT]: 'text-text-default',
    }
    return variant[type.value]
})

const progressClass = computed(() => {
    if (isFilled.value) return 'bg-text-neutral-on-filled'

    const variant: Record<ToastType, string> = {
        [ToastType.SUCCESS]: 'bg-background-success-bold',
        [ToastType.ERROR]: 'bg-background-danger-bold',
        [ToastType.WARNING]: 'bg-background-warning-bold',
        [ToastType.INFO]: 'bg-background-info-bold',
        [ToastType.DEFAULT]: 'bg-background-neutral-bold',
    }
    return variant[type.value]
})

const close = () => emit('close')

const startTimer = () => {
    if (typeof autoClose.value !== 'number' || autoClose.value <= 0) return

    startedAt = Date.now()
    timer = setTimeout(close, remaining)
}

const pause = () => {
    if (isPaused.value || props.toast.options.pauseOnHover === false) return

    isPaused.value = true
    progressAnimation?.pause()
    if (timer === undefined) return

    clearTimeout(timer)
    timer = undefined
    remaining -= Date.now() - startedAt
}

const resume = () => {
    if (!isPaused.value) return

    isPaused.value = false
    progressAnimation?.play()
    startTimer()
}

const buttonAttributes = (button: AlertButton) => {
    if (button.actionType === ButtonActionType.LINK) {
        return {
            to: button.to,
            target: button.isExternal ? '_blank' : '_self',
            rel: button.isExternal ? 'noopener noreferrer' : undefined,
            external: button.isExternal,
        }
    }

    return { type: 'button', disabled: button.disabled }
}

const onButtonClick = (button: AlertButton) => {
    if (button.disabled) return

    button.callback?.()
    close()
}

const onClick = (event: MouseEvent) => {
    if (props.toast.options.closeOnClick === false) return
    // Buttons and links inside custom content keep their own behavior
    if ((event.target as HTMLElement).closest('a, button, input, textarea, select')) return

    close()
}

// Renders a string, a VNode, or a component / render function that receives `closeToast` and `toastProps`
const ToastContentRenderer = () => {
    const content = props.toast.content

    if (typeof content === 'string') return content
    if (isVNode(content)) return content

    return h(content as Component, { closeToast: close, toastProps: props.toast.options })
}

onMounted(() => {
    remaining = typeof autoClose.value === 'number' ? autoClose.value : 0
    startTimer()
    progressAnimation = progressBar.value?.animate?.([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], {
        duration: remaining,
        easing: 'linear',
        fill: 'forwards',
    })
})

onBeforeUnmount(() => clearTimeout(timer))
</script>
