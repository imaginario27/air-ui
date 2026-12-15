import { useDSToasts } from '@/composables/toast/useDSToasts'

describe('useDSToasts', () => {
    afterEach(() => {
        useDSToasts().clearAll()
    })

    it('adds a toast with a generated id and the type', () => {
        const { show, toasts } = useDSToasts()

        const id = show(ToastType.ERROR, 'Boom')

        expect(toasts.value).toHaveLength(1)
        expect(toasts.value[0]).toMatchObject({ id, type: 'error', content: 'Boom' })
    })

    it('does not add a toast whose toastId is already visible', () => {
        const { show, toasts } = useDSToasts()

        show(ToastType.ERROR, 'Boom', { toastId: 'same' })
        show(ToastType.ERROR, 'Boom again', { toastId: 'same' })

        expect(toasts.value).toHaveLength(1)
        expect(toasts.value[0]!.content).toBe('Boom')
    })

    it('shows it again once it was removed', () => {
        const { show, remove, toasts } = useDSToasts()

        show(ToastType.INFO, 'Hi', { toastId: 'x' })
        remove('x')
        show(ToastType.INFO, 'Hi', { toastId: 'x' })

        expect(toasts.value).toHaveLength(1)
    })

    it('applies the shared defaults and lets the options override them', () => {
        const { show, toasts } = useDSToasts()
        const config = useToastifyConfig()

        show(ToastType.INFO, 'Default')
        show(ToastType.INFO, 'Custom', { autoClose: false, position: 'top-right' })

        expect(toasts.value[0]!.options).toMatchObject({ autoClose: config.autoClose, position: config.position })
        expect(toasts.value[1]!.options).toMatchObject({ autoClose: false, position: 'top-right' })
    })

    it('uses the type from the options when given', () => {
        const { show, toasts } = useDSToasts()

        show(ToastType.DEFAULT, 'Typed', { type: 'warning' })

        expect(toasts.value[0]!.type).toBe('warning')
    })

    it('calls onOpen and onClose', () => {
        const { show, remove } = useDSToasts()
        const onOpen = vi.fn()
        const onClose = vi.fn()

        show(ToastType.INFO, 'Hi', { toastId: 'cb', onOpen, onClose })
        expect(onOpen).toHaveBeenCalledTimes(1)

        remove('cb')
        expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('reports active toasts and clears them all', () => {
        const { show, isActive, clearAll, toasts } = useDSToasts()

        show(ToastType.INFO, 'A', { toastId: 'a' })
        show(ToastType.INFO, 'B', { toastId: 'b' })
        expect(isActive('a')).toBe(true)

        clearAll()
        expect(toasts.value).toHaveLength(0)
        expect(isActive('a')).toBe(false)
    })

    it('drops the oldest toast when the limit is reached', () => {
        const { show, toasts } = useDSToasts()

        show(ToastType.INFO, 'A', { toastId: 'a', limit: 2 })
        show(ToastType.INFO, 'B', { toastId: 'b', limit: 2 })
        show(ToastType.INFO, 'C', { toastId: 'c', limit: 2 })

        expect(toasts.value.map((toast) => toast.id)).toEqual(['b', 'c'])
    })
})
