import { createToast } from '@/composables/toast/createToast'

const setup = (driver: ToastDriver = ToastDriver.NATIVE) => {
    const state = { driver }
    const toastify = Object.assign(
        vi.fn(() => 1),
        {
            success: vi.fn(() => 2),
            error: vi.fn(() => 3),
            warning: vi.fn(() => 4),
            info: vi.fn(() => 5),
            remove: vi.fn(),
            clearAll: vi.fn(),
            isActive: vi.fn(() => true),
            update: vi.fn(),
            POSITION: { TOP_RIGHT: 'top-right' },
        },
    )
    const ds = { show: vi.fn(() => 'ds-id'), remove: vi.fn(), clearAll: vi.fn(), isActive: vi.fn(() => false) }
    const toast = createToast({ getDriver: () => state.driver, toastify, ds })

    return { state, toastify, ds, toast }
}

describe('createToast', () => {
    it('passes toastClass to vue3-toastify as toastClassName', () => {
        const { toast, toastify } = setup(ToastDriver.NATIVE)
        toast.success('Message', { toastClass: 'custom' })

        expect(toastify.success).toHaveBeenCalledWith('Message', { toastClassName: 'custom' })
    })

    it.each(['success', 'error', 'warning', 'info'] as const)(
        'routes %s to vue3-toastify by default (native)',
        (method) => {
            const { toast, toastify, ds } = setup()

            expect(toast[method]('Message', { toastId: 'id' })).toBe(toastify[method].mock.results[0]!.value)
            expect(toastify[method]).toHaveBeenCalledWith('Message', { toastId: 'id' })
            expect(ds.show).not.toHaveBeenCalled()
        },
    )

    it.each(['success', 'error', 'warning', 'info'] as const)('routes %s to the design system driver', (method) => {
        const { toast, toastify, ds } = setup(ToastDriver.DESIGN_SYSTEM)

        expect(toast[method]('Message', { toastId: 'id' })).toBe('ds-id')
        expect(ds.show).toHaveBeenCalledWith(method, 'Message', { toastId: 'id' })
        expect(toastify[method]).not.toHaveBeenCalled()
    })

    it('calls the toast itself as a default toast, or with the type in the options', () => {
        const { toast, toastify, ds, state } = setup()

        toast('Plain')
        expect(toastify).toHaveBeenCalledWith('Plain', undefined)

        state.driver = ToastDriver.DESIGN_SYSTEM
        toast('Plain')
        toast('Typed', { type: 'error' })
        expect(ds.show).toHaveBeenNthCalledWith(1, 'default', 'Plain', undefined)
        expect(ds.show).toHaveBeenNthCalledWith(2, 'error', 'Typed', { type: 'error' })
    })

    it('picks the driver on every call, so it can change after the plugin ran', () => {
        const { toast, toastify, ds, state } = setup()

        toast.error('First')
        state.driver = ToastDriver.DESIGN_SYSTEM
        toast.error('Second')

        expect(toastify.error).toHaveBeenCalledTimes(1)
        expect(ds.show).toHaveBeenCalledTimes(1)
    })

    it('routes remove, clearAll and isActive to the active driver', () => {
        const { toast, toastify, ds, state } = setup()

        toast.remove('a')
        toast.clearAll()
        expect(toast.isActive('a')).toBe(true)
        expect(toastify.remove).toHaveBeenCalledWith('a')
        expect(toastify.clearAll).toHaveBeenCalled()

        state.driver = ToastDriver.DESIGN_SYSTEM
        toast.remove('b')
        toast.clearAll()
        expect(toast.isActive('b')).toBe(false)
        expect(ds.remove).toHaveBeenCalledWith('b')
        expect(ds.clearAll).toHaveBeenCalled()
    })

    it.each([
        ['bold', 'colored'],
        ['soft', 'light'],
        ['light', 'light'],
    ])('passes the %s theme to vue3-toastify as %s', (theme, nativeTheme) => {
        const { toast, toastify } = setup()

        toast.success('Message', { theme: theme as ToastTheme })

        expect(toastify.success).toHaveBeenCalledWith('Message', { theme: nativeTheme })
    })

    it('falls through to vue3-toastify for everything else', () => {
        const { toast, toastify } = setup(ToastDriver.DESIGN_SYSTEM)

        expect(toast.POSITION.TOP_RIGHT).toBe('top-right')
        expect(toast.update).toBe(toastify.update)
    })
})
