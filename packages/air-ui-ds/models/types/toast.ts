import type { Component, VNode } from 'vue'

export interface ToastContentProps {
    closeToast: () => void
    toastProps: ToastOptions
}

export type ToastContent = string | VNode | Component | ((props: ToastContentProps) => VNode | VNode[])

export interface ToastOptions {
    toastId?: string | number
    title?: string
    buttons?: AlertButton[]
    type?: ToastType | `${ToastType}`
    autoClose?: number | false
    closeButton?: boolean
    hideProgressBar?: boolean
    icon?: boolean | string
    iconMap?: Partial<Record<ToastType | `${ToastType}`, string>>
    toastClass?: string
    useGradientBackground?: boolean
    position?: ToastPosition | `${ToastPosition}`
    // `colored` is the vue3-toastify name of `bold`, kept so existing projects keep working
    transition?: ToastTransition | `${ToastTransition}`
    theme?: ToastTheme | `${ToastTheme}` | 'colored'
    closeOnClick?: boolean
    pauseOnHover?: boolean
    role?: string
    limit?: number
    data?: unknown
    onOpen?: () => void
    onClose?: () => void
}

export interface DSToast {
    id: string | number
    type: ToastType
    content: ToastContent
    options: ToastOptions
}

export interface DSToastApi {
    show: (type: ToastType, content: ToastContent, options?: ToastOptions) => string | number
    remove: (id?: string | number) => void
    clearAll: () => void
    isActive: (id: string | number) => boolean
}

export type ToastifyLike = ((content: ToastContent, options?: ToastOptions) => string | number) & Record<string, any>
