import { mount } from '@vue/test-utils'
import Tooltip from '@/components/popovers/Tooltip.vue'
import { Position } from '@/models/enums/positions'
import { nextTick } from 'vue'

const factory = (props = {}) =>
    mount(Tooltip, {
        props: { text: 'Help text', delay: 0, ...props },
        slots: { default: '<button>Trigger</button>' },
        attachTo: document.body,
        global: { stubs: { transition: true } },
    })

describe('Tooltip', () => {
    beforeEach(() => vi.useFakeTimers())
    afterEach(() => vi.useRealTimers())

    it('renders the activator and hides the tooltip initially', () => {
        const wrapper = factory()
        expect(wrapper.html()).toContain('Trigger')
        expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)
    })

    it('shows the text on mouseenter after the delay', async () => {
        const wrapper = factory({ delay: 200 })
        await wrapper.find('.tooltip-activator').trigger('pointerenter')
        expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)

        vi.advanceTimersByTime(200)
        await nextTick()
        expect(wrapper.find('[role="tooltip"]').text()).toBe('Help text')
    })

    it('opens on focus and closes on blur', async () => {
        const wrapper = factory()
        await wrapper.find('.tooltip-activator').trigger('focusin')
        vi.advanceTimersByTime(0)
        await nextTick()
        expect(wrapper.find('[role="tooltip"]').exists()).toBe(true)

        await wrapper.find('.tooltip-activator').trigger('focusout')
        await nextTick()
        expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)
    })

    it('links the trigger with aria-describedby while open', async () => {
        const wrapper = factory()
        await wrapper.find('.tooltip-activator').trigger('pointerenter')
        vi.advanceTimersByTime(0)
        await nextTick()
        await nextTick()

        const id = wrapper.find('[role="tooltip"]').attributes('id')
        expect(wrapper.find('button').attributes('aria-describedby')).toBe(id)
    })

    it('makes the activator focusable when the slot has no interactive element', async () => {
        const wrapper = mount(Tooltip, {
            props: { text: 'Info', delay: 0 },
            slots: { default: '<span>i</span>' },
            attachTo: document.body,
            global: { stubs: { transition: true } },
        })
        const activator = wrapper.find('.tooltip-activator')
        expect(activator.attributes('tabindex')).toBe('0')

        await activator.trigger('focusin')
        vi.advanceTimersByTime(0)
        await nextTick()
        await nextTick()
        expect(activator.attributes('aria-describedby')).toBe(wrapper.find('[role="tooltip"]').attributes('id'))
    })

    it('toggles on tap without delay and ignores touch hover', async () => {
        const wrapper = factory({ delay: 500 })
        const activator = wrapper.find('.tooltip-activator')

        await activator.trigger('pointerenter', { pointerType: 'touch' })
        vi.advanceTimersByTime(600)
        await nextTick()
        expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)

        await activator.trigger('pointerdown', { pointerType: 'touch' })
        await activator.trigger('focusin')
        vi.advanceTimersByTime(600)
        await nextTick()
        expect(wrapper.find('[role="tooltip"]').exists()).toBe(true)

        await activator.trigger('pointerdown', { pointerType: 'touch' })
        await nextTick()
        expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)
    })

    it('closes when tapping outside', async () => {
        const wrapper = factory()
        await wrapper.find('.tooltip-activator').trigger('pointerdown', { pointerType: 'touch' })
        await nextTick()
        expect(wrapper.find('[role="tooltip"]').exists()).toBe(true)

        document.body.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }))
        document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }))
        await nextTick()
        expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)
    })

    it('closes on Escape', async () => {
        const wrapper = factory()
        await wrapper.find('.tooltip-activator').trigger('pointerenter')
        vi.advanceTimersByTime(0)
        await nextTick()

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        await nextTick()
        expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)
    })

    it.each([
        [Position.TOP, 'bottom-full'],
        [Position.BOTTOM, 'top-full'],
    ])('places the tooltip with position %s', async (position, expected) => {
        const wrapper = factory({ position })
        await wrapper.find('.tooltip-activator').trigger('pointerenter')
        vi.advanceTimersByTime(0)
        await nextTick()
        expect(wrapper.find('[role="tooltip"]').classes()).toContain(expected)
    })

    it('renders the content slot instead of text', async () => {
        const wrapper = mount(Tooltip, {
            props: { delay: 0 },
            slots: { default: '<button>T</button>', content: '<b>Rich</b>' },
            attachTo: document.body,
            global: { stubs: { transition: true } },
        })
        await wrapper.find('.tooltip-activator').trigger('pointerenter')
        vi.advanceTimersByTime(0)
        await nextTick()
        expect(wrapper.find('[role="tooltip"] b').text()).toBe('Rich')
    })
})
