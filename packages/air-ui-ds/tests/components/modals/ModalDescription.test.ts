import { mount } from '@vue/test-utils'
import ModalDescription from '~/components/modals/ModalDescription.vue'

describe('ModalDescription', () => {
    it('renders the slot inside a paragraph', () => {
        const wrapper = mount(ModalDescription, { slots: { default: 'Are you sure?' } })
        expect(wrapper.element.tagName).toBe('P')
        expect(wrapper.text()).toBe('Are you sure?')
    })
})
