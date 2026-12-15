import { mount } from '@vue/test-utils'
import PopoverCard from '~/components/popovers/Popover.vue'
import Card from '@/components/cards/Card.vue'
import { Trigger } from '@/models/enums/triggers'
import { nextTick } from 'vue'

const factory = (props = {}) => {
    return mount(PopoverCard, {
        props: {
            ...props,
        },
        slots: {
            activator: '<button>Activator</button>',
            content: '<div>Popover Content</div>',
        },
        attachTo: document.body,
    })
}

describe('PopoverCard', () => {
    it('renders activator slot', () => {
        const wrapper = factory()
        expect(wrapper.html()).toContain('Activator')
    })

    it('does not show popover initially', () => {
        const wrapper = factory()
        expect(wrapper.findComponent(Card).exists()).toBe(false)
    })

    it('opens popover on hover when trigger is hover', async () => {
        const wrapper = factory({ trigger: Trigger.HOVER })
        await wrapper.find('.popover-activator').trigger('mouseenter')
        await nextTick()
        expect(wrapper.findComponent(Card).exists()).toBe(true)
    })

    it('closes popover on mouseleave after delay when trigger is hover', async () => {
        vi.useFakeTimers()
        const wrapper = factory({ trigger: Trigger.HOVER })
        await wrapper.find('.popover-activator').trigger('mouseenter')
        await nextTick()
        expect(wrapper.findComponent(Card).exists()).toBe(true)

        await wrapper.find('.popover-activator').trigger('mouseleave')
        vi.advanceTimersByTime(200)
        await nextTick()
        expect(wrapper.findComponent(Card).exists()).toBe(false)
        vi.useRealTimers()
    })

    it('toggles popover on click when trigger is click', async () => {
        const wrapper = factory({ trigger: Trigger.CLICK })
        await wrapper.find('.popover-activator').trigger('click')
        await nextTick()
        expect(wrapper.findComponent(Card).exists()).toBe(true)

        await wrapper.find('.popover-activator').trigger('click')
        await nextTick()
        expect(wrapper.findComponent(Card).exists()).toBe(false)
    })
})

describe('PopoverCard accessibility', () => {
    afterEach(() => (document.body.innerHTML = ''))

    const trigger = (wrapper: ReturnType<typeof factory>) => wrapper.get('.popover-activator button')

    it('marks the activator as a popup trigger and collapsed', async () => {
        const wrapper = factory({ trigger: Trigger.CLICK })
        await nextTick()
        expect(trigger(wrapper).attributes('aria-haspopup')).toBe('dialog')
        expect(trigger(wrapper).attributes('aria-expanded')).toBe('false')
        expect(trigger(wrapper).attributes('aria-controls')).toBeUndefined()
    })

    it('sets aria-expanded and aria-controls pointing to the panel while open', async () => {
        const wrapper = factory({ trigger: Trigger.CLICK })
        await wrapper.get('.popover-activator').trigger('click')
        await nextTick()
        await nextTick()

        const panel = wrapper.getComponent(Card)
        expect(panel.attributes('role')).toBe('dialog')
        expect(trigger(wrapper).attributes('aria-expanded')).toBe('true')
        expect(trigger(wrapper).attributes('aria-controls')).toBe(panel.attributes('id'))
    })

    it('closes on Escape and returns focus to the trigger', async () => {
        const wrapper = factory({ trigger: Trigger.CLICK })
        await wrapper.get('.popover-activator').trigger('click')
        await nextTick()
        expect(wrapper.findComponent(Card).exists()).toBe(true)

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        await nextTick()

        expect(wrapper.findComponent(Card).exists()).toBe(false)
        expect(document.activeElement).toBe(trigger(wrapper).element)
    })

    it('ignores Escape while closed', async () => {
        const wrapper = factory({ trigger: Trigger.CLICK })
        const focus = vi.spyOn(trigger(wrapper).element as HTMLElement, 'focus')
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        expect(focus).not.toHaveBeenCalled()
    })

    it('opens on keyboard focus when the trigger is hover', async () => {
        const wrapper = factory({ trigger: Trigger.HOVER })
        await trigger(wrapper).trigger('focusin')
        await nextTick()
        expect(wrapper.findComponent(Card).exists()).toBe(true)
    })

    it('closes when focus leaves a hover popover', async () => {
        const wrapper = factory({ trigger: Trigger.HOVER })
        await trigger(wrapper).trigger('focusin')
        await nextTick()
        await wrapper.get('.popover-container').trigger('focusout', { relatedTarget: document.body })
        await nextTick()
        expect(wrapper.findComponent(Card).exists()).toBe(false)
    })

    it('does not open on focus when the trigger is click', async () => {
        const wrapper = factory({ trigger: Trigger.CLICK })
        await trigger(wrapper).trigger('focusin')
        await nextTick()
        expect(wrapper.findComponent(Card).exists()).toBe(false)
    })
})
