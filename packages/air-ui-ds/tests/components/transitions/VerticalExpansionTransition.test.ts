import { mount } from '@vue/test-utils'
import VerticalExpansionTransition from '~/components/transitions/VerticalExpansionTransition.vue'

describe('VerticalExpansionTransition', () => {
    it('wraps the slot in an overflow-hidden container', () => {
        const wrapper = mount(VerticalExpansionTransition, { slots: { default: '<span>content</span>' } })
        expect(wrapper.find('div.overflow-hidden span').text()).toBe('content')
    })
})
