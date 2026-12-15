import { mount } from '@vue/test-utils'
import Checkbox from '~/components/forms/fields/checkbox/Checkbox.vue'

describe('Checkbox', () => {
    const factory = (props = {}) => mount(Checkbox, { props: { id: 'cb', ...props } })

    it('exposes the checkbox role and its checked state', () => {
        expect(factory().get('[role="checkbox"]').attributes('aria-checked')).toBe('false')
        expect(factory({ modelValue: true }).get('[role="checkbox"]').attributes('aria-checked')).toBe('true')
    })

    it('falls back to the id as aria-label', () => {
        expect(factory().get('input').attributes('aria-label')).toBe('cb')
        expect(factory({ ariaLabel: 'Accept' }).get('input').attributes('aria-label')).toBe('Accept')
    })

    it('emits the inverted value on click', async () => {
        const wrapper = factory({ modelValue: false })
        await wrapper.get('[role="checkbox"]').trigger('click')
        expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    })

    it('emits the inverted value on native change', async () => {
        const wrapper = factory({ modelValue: true })
        await wrapper.get('input').trigger('change')
        expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    })

    it('does not emit when disabled or readonly', async () => {
        for (const props of [{ disabled: true }, { readonly: true }]) {
            const wrapper = factory(props)
            await wrapper.get('[role="checkbox"]').trigger('click')
            await wrapper.get('input').trigger('change')
            expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        }
    })

    it('marks readonly with aria-readonly', () => {
        expect(factory({ readonly: true }).get('[role="checkbox"]').attributes('aria-readonly')).toBe('true')
        expect(factory().get('[role="checkbox"]').attributes('aria-readonly')).toBeUndefined()
    })
})
