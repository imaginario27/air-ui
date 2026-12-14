import { mount } from '@vue/test-utils'
import TriStateCheckbox from '~/components/forms/fields/checkbox/TriStateCheckbox.vue'

describe('TriStateCheckbox', () => {
    const factory = (props = {}) => mount(TriStateCheckbox, { props: { id: 'tri', ...props } })
    const aria = (value: TriStateValue) =>
        factory({ modelValue: value }).get('[role="checkbox"]').attributes('aria-checked')

    it('maps each state to aria-checked', () => {
        expect(aria(TriStateValue.UNCHECKED)).toBe('false')
        expect(aria(TriStateValue.CHECKED)).toBe('true')
        expect(aria(TriStateValue.INDETERMINATE)).toBe('mixed')
    })

    it('defaults to unchecked', () => {
        expect(factory().get('[role="checkbox"]').attributes('aria-checked')).toBe('false')
    })

    it('checks when unchecked or indeterminate', async () => {
        for (const value of [TriStateValue.UNCHECKED, TriStateValue.INDETERMINATE]) {
            const wrapper = factory({ modelValue: value })
            await wrapper.get('[role="checkbox"]').trigger('click')
            expect(wrapper.emitted('update:modelValue')).toEqual([[TriStateValue.CHECKED]])
        }
    })

    it('unchecks when checked', async () => {
        const wrapper = factory({ modelValue: TriStateValue.CHECKED })
        await wrapper.get('[role="checkbox"]').trigger('click')
        expect(wrapper.emitted('update:modelValue')).toEqual([[TriStateValue.UNCHECKED]])
    })

    it('does not emit when disabled or readonly', async () => {
        for (const props of [{ disabled: true }, { readonly: true }]) {
            const wrapper = factory(props)
            await wrapper.get('[role="checkbox"]').trigger('click')
            expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        }
    })
})
