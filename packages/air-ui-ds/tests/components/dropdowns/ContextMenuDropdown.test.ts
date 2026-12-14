import { mount } from '@vue/test-utils'
import ContextMenuDropdown from '~/components/dropdowns/ContextMenuDropdown.vue'

const factory = (props = {}, slots = {}) =>
    mount(ContextMenuDropdown, {
        props: { modelValue: true, shouldTeleport: false, ...props },
        slots: { default: '<button class="entry">Item</button>', ...slots },
        attachTo: document.body,
        global: { stubs: { Transition: false } },
    })

describe('ContextMenuDropdown', () => {
    afterEach(() => {
        document.body.innerHTML = ''
        document.body.removeAttribute('style')
    })

    it('renders nothing while closed', () => {
        expect(factory({ modelValue: false }).find('[data-context-menu-panel]').exists()).toBe(false)
    })

    it('renders the panel and its slot while open', () => {
        const wrapper = factory()
        expect(wrapper.find('[data-context-menu-panel]').exists()).toBe(true)
        expect(wrapper.find('.entry').text()).toBe('Item')
    })

    it('prefers the items slot over the default one', () => {
        const wrapper = factory({}, { items: '<span class="from-items">x</span>' })
        expect(wrapper.find('.from-items').exists()).toBe(true)
        expect(wrapper.find('.entry').exists()).toBe(false)
    })

    it('exposes onClose to the slot', async () => {
        const wrapper = factory(
            {},
            { default: `<template #default="{ onClose }"><button class="c" @click="onClose">c</button></template>` },
        )
        await wrapper.get('.c').trigger('click')
        expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    })

    it('applies width and z-index to the fixed panel', () => {
        const style = factory({ width: 300, zIndex: '99' }).get('[data-context-menu-panel]').attributes('style')!
        expect(style).toContain('position: fixed')
        expect(style).toContain('width: 300px')
        expect(style).toContain('z-index: 99')
    })

    it('toggles shadow and border classes', () => {
        const plain = factory({ hasShadow: false, hasBorder: false }).get('[data-context-menu-panel]').classes()
        expect(plain).not.toContain('shadow-lg')
        expect(plain).not.toContain('border')
        expect(factory().get('[data-context-menu-panel]').classes()).toEqual(
            expect.arrayContaining(['shadow-lg', 'border']),
        )
    })

    it('closes on Escape', async () => {
        const wrapper = factory()
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    })

    it('closes on a mousedown outside but not inside', async () => {
        const wrapper = factory()
        wrapper.get('.entry').element.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()

        document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
        expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    })

    it('ignores Escape while closed', () => {
        const wrapper = factory({ modelValue: false })
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('locks body scroll while open and restores it on close', async () => {
        document.body.style.overflow = 'auto'
        const wrapper = factory({ modelValue: false })
        await wrapper.setProps({ modelValue: true })
        expect(document.body.style.overflow).toBe('hidden')
        await wrapper.setProps({ modelValue: false })
        expect(document.body.style.overflow).toBe('auto')
    })

    it('restores body scroll on unmount', async () => {
        const wrapper = factory({ modelValue: false })
        await wrapper.setProps({ modelValue: true })
        wrapper.unmount()
        expect(document.body.style.overflow).toBe('')
    })

    it('teleports the panel to the target', () => {
        factory({ shouldTeleport: true })
        expect(document.body.querySelector('[data-context-menu-panel]')).not.toBeNull()
    })

    it('stops listening to document events after unmount', () => {
        const wrapper = factory()
        wrapper.unmount()
        const spy = vi.fn()
        document.addEventListener('keydown', spy)
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })
})
