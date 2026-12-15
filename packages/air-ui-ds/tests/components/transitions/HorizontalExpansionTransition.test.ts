import { mount } from '@vue/test-utils'
import HorizontalExpansionTransition from '~/components/transitions/HorizontalExpansionTransition.vue'

describe('HorizontalExpansionTransition', () => {
    it('renders the slot content', () => {
        const wrapper = mount(HorizontalExpansionTransition, { slots: { default: '<span>content</span>' } })
        expect(wrapper.find('span').text()).toBe('content')
    })
})
