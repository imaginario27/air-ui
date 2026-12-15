const toasts = ref<DSToast[]>([])
let counter = 0

const remove = (id?: string | number) => {
    const targets = id === undefined ? [...toasts.value] : toasts.value.filter((toast) => toast.id === id)
    if (!targets.length) return

    toasts.value = toasts.value.filter((toast) => !targets.includes(toast))
    targets.forEach((toast) => toast.options.onClose?.())
}

const show = (type: ToastType, content: ToastContent, options: ToastOptions = {}): string | number => {
    const id = options.toastId ?? `ds-toast-${++counter}`

    if (toasts.value.some((toast) => toast.id === id)) return id

    // Defaults come from the same object vue3-toastify reads, so `useToastifyConfig()` applies to both drivers
    const resolved: ToastOptions = { ...(useToastifyConfig() as ToastOptions), ...options, toastId: id }
    const resolvedType = (options.type ?? type) as ToastType

    if (resolved.limit && toasts.value.length >= resolved.limit) {
        remove(toasts.value[0]?.id)
    }

    toasts.value = [
        ...toasts.value,
        {
            id,
            type: resolvedType,
            content: typeof content === 'string' ? content : (markRaw(content as object) as ToastContent),
            options: resolved,
        },
    ]
    resolved.onOpen?.()

    return id
}

const isActive = (id: string | number) => toasts.value.some((toast) => toast.id === id)

const clearAll = () => remove()

export const useDSToasts = () => ({ toasts, show, remove, clearAll, isActive })
