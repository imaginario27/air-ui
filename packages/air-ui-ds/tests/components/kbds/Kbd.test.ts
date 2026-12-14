import { mount } from '@vue/test-utils'
import Kbd from '~/components/kbds/Kbd.vue'

describe('Kbd', () => {
    it('renders a kbd element with the default text', () => {
        const wrapper = mount(Kbd)
        expect(wrapper.element.tagName).toBe('KBD')
        expect(wrapper.text()).toBe('Enter')
    })

    it('renders the given text', () => {
        expect(mount(Kbd, { props: { text: 'Ctrl' } }).text()).toBe('Ctrl')
    })
})
