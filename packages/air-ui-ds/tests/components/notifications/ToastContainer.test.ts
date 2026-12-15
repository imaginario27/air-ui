import { mount } from '@vue/test-utils'
import { h } from 'vue'
import ToastContainer from '@/components/notifications/ToastContainer.vue'
import { useDSToasts } from '@/composables/toast/useDSToasts'

const factory = () => mount(ToastContainer, { attachTo: document.body, global: { stubs: { TransitionGroup: false } } })

describe('ToastContainer.vue', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        useDSToasts().clearAll()
        vi.useRealTimers()
        document.body.innerHTML = ''
    })

    it('renders a toast with its message', async () => {
        const wrapper = factory()
        useDSToasts().show(ToastType.SUCCESS, 'Saved')
        await nextTick()

        expect(wrapper.text()).toContain('Saved')
        wrapper.unmount()
    })

    it.each([
        [ToastType.ERROR, 'alert'],
        [ToastType.SUCCESS, 'status'],
        [ToastType.INFO, 'status'],
        [ToastType.WARNING, 'status'],
    ])('announces %s toasts with role %s', async (type, role) => {
        const wrapper = factory()
        useDSToasts().show(type, 'Message')
        await nextTick()

        expect(wrapper.find(`[role="${role}"]`).exists()).toBe(true)
        wrapper.unmount()
    })

    it('uses the role given in the options', async () => {
        const wrapper = factory()
        useDSToasts().show(ToastType.ERROR, 'Message', { role: 'status' })
        await nextTick()

        expect(wrapper.find('[role="status"]').exists()).toBe(true)
        wrapper.unmount()
    })

    it('closes after autoClose milliseconds', async () => {
        const wrapper = factory()
        const { show, toasts } = useDSToasts()
        show(ToastType.INFO, 'Bye', { autoClose: 1000 })
        await nextTick()

        vi.advanceTimersByTime(999)
        expect(toasts.value).toHaveLength(1)

        vi.advanceTimersByTime(1)
        expect(toasts.value).toHaveLength(0)
        wrapper.unmount()
    })

    it('stays open when autoClose is false', async () => {
        const wrapper = factory()
        const { show, toasts } = useDSToasts()
        show(ToastType.INFO, 'Stay', { autoClose: false })
        await nextTick()

        vi.advanceTimersByTime(60000)
        expect(toasts.value).toHaveLength(1)
        wrapper.unmount()
    })

    it('pauses the timer on hover and resumes with the remaining time', async () => {
        const wrapper = factory()
        const { show, toasts } = useDSToasts()
        show(ToastType.INFO, 'Hover', { autoClose: 1000 })
        await nextTick()

        const item = wrapper.find('[role="status"]')
        vi.advanceTimersByTime(400)
        await item.trigger('mouseenter')
        vi.advanceTimersByTime(5000)
        expect(toasts.value).toHaveLength(1)

        await item.trigger('mouseleave')
        vi.advanceTimersByTime(599)
        expect(toasts.value).toHaveLength(1)
        vi.advanceTimersByTime(1)
        expect(toasts.value).toHaveLength(0)
        wrapper.unmount()
    })

    it('animates the progress bar for the autoClose time and pauses it on hover', async () => {
        const animation = { pause: vi.fn(), play: vi.fn() }
        const animate = vi.fn(() => animation)
        Object.defineProperty(HTMLElement.prototype, 'animate', { value: animate, configurable: true })

        const wrapper = factory()
        useDSToasts().show(ToastType.INFO, 'Progress', { autoClose: 2000 })
        await nextTick()

        expect(animate).toHaveBeenCalledWith(
            [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
            expect.objectContaining({ duration: 2000, easing: 'linear', fill: 'forwards' }),
        )

        const item = wrapper.find('[role="status"]')
        await item.trigger('mouseenter')
        expect(animation.pause).toHaveBeenCalled()
        await item.trigger('mouseleave')
        expect(animation.play).toHaveBeenCalled()

        wrapper.unmount()
        delete (HTMLElement.prototype as any).animate
    })

    it.each([
        ['bold', 'bg-background-success-bold'],
        ['colored', 'bg-background-success-bold'],
        ['soft', 'bg-background-success-subtler'],
        ['light', 'bg-background-surface'],
        ['dark', 'bg-background-container-surface'],
    ] as const)('uses the %s theme background', async (theme, backgroundClass) => {
        const wrapper = factory()
        useDSToasts().show(ToastType.SUCCESS, 'Themed', { theme })
        await nextTick()

        expect(wrapper.find('[role="status"]').classes()).toContain(backgroundClass)
        wrapper.unmount()
    })

    it('forces the dark token set with the dark theme', async () => {
        const wrapper = factory()
        useDSToasts().show(ToastType.SUCCESS, 'Themed', { theme: 'dark' })
        await nextTick()

        expect(wrapper.find('[role="status"]').classes()).toContain('dark')
        wrapper.unmount()
    })

    it('uses iconMap for the toast type and lets icon override it', async () => {
        const wrapper = factory()
        const iconMap = { [ToastType.SUCCESS]: 'mdi:star' }
        useDSToasts().show(ToastType.SUCCESS, 'Mapped', { iconMap, autoClose: false })
        useDSToasts().show(ToastType.SUCCESS, 'Overridden', { iconMap, icon: 'mdi:heart', autoClose: false })
        useDSToasts().show(ToastType.ERROR, 'Unmapped', { iconMap, autoClose: false })
        await nextTick()

        const icons = wrapper.findAllComponents({ name: 'Icon' }).map((icon) => icon.props('name'))
        expect(icons).toEqual(expect.arrayContaining(['mdi:star', 'mdi:heart', 'mdi:close-octagon-outline']))
        wrapper.unmount()
    })

    it.each([
        [undefined, 'slide'],
        ['zoom', 'zoom'],
        ['none', 'none'],
    ] as const)('uses the %s transition (resolved as %s)', async (transition, expected) => {
        const wrapper = factory()
        useDSToasts().show(ToastType.INFO, 'Animated', { transition, autoClose: false })
        await nextTick()

        expect(wrapper.find('[role="status"]').attributes('data-transition')).toBe(expected)
        wrapper.unmount()
    })

    it.each([
        [false, 'bg-background-success-bold'],
        [true, 'bg-linear-to-br'],
    ])('useGradientBackground=%s renders %s', async (useGradientBackground, expected) => {
        const wrapper = factory()
        useDSToasts().show(ToastType.SUCCESS, 'Gradient', { useGradientBackground, autoClose: false })
        await nextTick()

        expect(wrapper.find('[role="status"]').classes()).toContain(expected)
        wrapper.unmount()
    })

    it('shows the title above the content', async () => {
        const wrapper = factory()
        useDSToasts().show(ToastType.SUCCESS, 'Your changes are live', { title: 'Saved' })
        await nextTick()

        expect(wrapper.find('p.font-semibold').text()).toBe('Saved')
        expect(wrapper.text()).toContain('Your changes are live')
        wrapper.unmount()
    })

    it('shows no title element when there is no title', async () => {
        const wrapper = factory()
        useDSToasts().show(ToastType.SUCCESS, 'Plain')
        await nextTick()

        expect(wrapper.find('p.font-semibold').exists()).toBe(false)
        wrapper.unmount()
    })

    it('renders the buttons below the content and runs the callback, then closes', async () => {
        const wrapper = factory()
        const { show, toasts } = useDSToasts()
        const callback = vi.fn()
        show(ToastType.INFO, 'Message deleted', {
            autoClose: false,
            buttons: [{ text: 'Undo', callback }, { text: 'Dismiss' }],
        })
        await nextTick()

        const buttons = wrapper.findAll('[role="status"] button').filter((button) => button.text() !== '')
        expect(buttons.map((button) => button.text())).toEqual(['Undo', 'Dismiss'])
        expect(wrapper.text().indexOf('Message deleted')).toBeLessThan(wrapper.text().indexOf('Undo'))

        await buttons[0]!.trigger('click')
        expect(callback).toHaveBeenCalledTimes(1)
        expect(toasts.value).toHaveLength(0)
        wrapper.unmount()
    })

    it('does not run a disabled button', async () => {
        const wrapper = factory()
        const { show, toasts } = useDSToasts()
        const callback = vi.fn()
        show(ToastType.INFO, 'Disabled', { autoClose: false, buttons: [{ text: 'Undo', disabled: true, callback }] })
        await nextTick()

        await wrapper
            .findAll('button')
            .find((button) => button.text() === 'Undo')!
            .trigger('click')
        expect(callback).not.toHaveBeenCalled()
        expect(toasts.value).toHaveLength(1)
        wrapper.unmount()
    })

    it('renders no buttons area when there are none', async () => {
        const wrapper = factory()
        useDSToasts().show(ToastType.INFO, 'Plain', { autoClose: false, buttons: [] })
        await nextTick()

        expect(wrapper.find('.mt-2.flex').exists()).toBe(false)
        wrapper.unmount()
    })

    it('closes with the close button, which has an accessible name', async () => {
        const wrapper = factory()
        const { show, toasts } = useDSToasts()
        show(ToastType.INFO, 'Close me', { autoClose: false })
        await nextTick()

        const button = wrapper.find('button')
        expect(button.attributes('aria-label')).toBe('Close')

        await button.trigger('click')
        expect(toasts.value).toHaveLength(0)
        wrapper.unmount()
    })

    it('hides the close button and the progress bar when asked', async () => {
        const wrapper = factory()
        useDSToasts().show(ToastType.INFO, 'Plain', { closeButton: false, hideProgressBar: true })
        await nextTick()

        expect(wrapper.find('button').exists()).toBe(false)
        expect(wrapper.find('.toast-progress').exists()).toBe(false)
        wrapper.unmount()
    })

    it.each([
        ['click', 'click', {}],
        ['Escape', 'keydown', { key: 'Escape' }],
    ])('closes on %s', async (_name, event, payload) => {
        const wrapper = factory()
        const { show, toasts } = useDSToasts()
        show(ToastType.INFO, 'Close me', { autoClose: false })
        await nextTick()

        await wrapper.find('[role="status"]').trigger(event, payload)
        expect(toasts.value).toHaveLength(0)
        wrapper.unmount()
    })

    it('does not close on click when closeOnClick is false', async () => {
        const wrapper = factory()
        const { show, toasts } = useDSToasts()
        show(ToastType.INFO, 'Sticky', { autoClose: false, closeOnClick: false })
        await nextTick()

        await wrapper.find('[role="status"]').trigger('click')
        expect(toasts.value).toHaveLength(1)
        wrapper.unmount()
    })

    it('renders custom content and gives it closeToast', async () => {
        const wrapper = factory()
        const { show, toasts } = useDSToasts()
        show(
            ToastType.WARNING,
            ({ closeToast }: ToastContentProps) =>
                h('button', { 'data-test': 'custom', onClick: closeToast }, 'Custom'),
            { autoClose: false, closeButton: false, icon: false, toastClass: 'toast-alert' },
        )
        await nextTick()

        expect(wrapper.find('.toast-alert').exists()).toBe(true)
        await wrapper.find('[data-test="custom"]').trigger('click')
        expect(toasts.value).toHaveLength(0)
        wrapper.unmount()
    })

    it('places each toast in the container of its position', async () => {
        const wrapper = factory()
        useDSToasts().show(ToastType.INFO, 'Top', { position: 'top-right', autoClose: false })
        await nextTick()

        expect(wrapper.find('.top-0.right-0').text()).toContain('Top')
        expect(wrapper.find('.bottom-0.left-1\\/2').text()).toBe('')
        wrapper.unmount()
    })
})
