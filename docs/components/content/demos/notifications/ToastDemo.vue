<template>
    <ActionButton :styleType="ButtonStyleType.NEUTRAL_FILLED" text="Show toast" @click="showToast" />
</template>

<script setup lang="ts">
const props = defineProps({
    title: {
        type: String as PropType<string>,
        default: '',
    },
    text: {
        type: String as PropType<string>,
        default: 'Changes saved successfully',
    },
    type: {
        type: String as PropType<ToastType>,
        default: ToastType.SUCCESS,
        validator: (value: ToastType) => Object.values(ToastType).includes(value),
    },
    position: {
        type: String as PropType<ToastPosition>,
        default: ToastPosition.BOTTOM_CENTER,
    },
    theme: {
        type: String as PropType<ToastTheme>,
        default: ToastTheme.BOLD,
        validator: (value: ToastTheme) => Object.values(ToastTheme).includes(value),
    },
    transition: {
        type: String as PropType<ToastTransition>,
        default: ToastTransition.SLIDE,
        validator: (value: ToastTransition) => Object.values(ToastTransition).includes(value),
    },
    autoClose: {
        type: Number as PropType<number>,
        default: 5000,
    },
    closeButton: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    hideProgressBar: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    useGradientBackground: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    showIcon: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    icon: {
        type: String as PropType<string>,
        default: '',
    },
    closeOnClick: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    pauseOnHover: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    toastClass: {
        type: String as PropType<string>,
        default: '',
    },
    driver: {
        type: String as PropType<ToastDriver>,
        default: ToastDriver.DESIGN_SYSTEM,
        validator: (value: ToastDriver) => Object.values(ToastDriver).includes(value),
    },
})

const toast = useToast()
const dsConfig = useDSConfig()

watch(
    () => props.driver,
    (driver) => {
        dsConfig.toast.driver = driver
    },
    { immediate: true },
)

const showToast = () => {
    const options = {
        title: props.title || undefined,
        position: props.position,
        theme: props.theme,
        transition: props.transition,
        useGradientBackground: props.useGradientBackground,
        autoClose: props.autoClose,
        closeButton: props.closeButton,
        hideProgressBar: props.hideProgressBar,
        icon: props.showIcon ? props.icon || undefined : false,
        closeOnClick: props.closeOnClick,
        pauseOnHover: props.pauseOnHover,
        toastClass: props.toastClass || undefined,
    }

    if (props.type === ToastType.DEFAULT) {
        toast(props.text, options)
        return
    }
    toast[props.type](props.text, options)
}
</script>
