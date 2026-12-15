import { createVNode, render } from 'vue'
import Vue3Toastify, { toast as toastify } from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'
// Relative on purpose: when `docs` extends this layer, `@/` resolves to the docs root, not this package
import ToastContainer from '../components/notifications/ToastContainer.vue'

export default defineNuxtPlugin((nuxtApp) => {
    const config = useToastifyConfig()
    const dsConfig = useDSConfig()

    nuxtApp.vueApp.use(Vue3Toastify, config)

    const ds = useDSToasts()
    let isContainerMounted = false

    // The built-in container mounts itself on first use: projects do not have to add it to their layouts
    const mountContainer = () => {
        if (isContainerMounted) return

        const element = document.createElement('div')
        document.body.appendChild(element)

        const vnode = createVNode(ToastContainer)
        vnode.appContext = nuxtApp.vueApp._context
        render(vnode, element)
        isContainerMounted = true
    }

    const toast = createToast({
        getDriver: () => dsConfig.toast.driver,
        toastify: toastify as unknown as ToastifyLike,
        ds: {
            ...ds,
            show: (type, content, options) => {
                if (import.meta.server) return options?.toastId ?? ''

                mountContainer()
                return ds.show(type, content, options)
            },
        },
    })

    return {
        provide: { toast: toast as unknown as typeof toastify },
    }
})
