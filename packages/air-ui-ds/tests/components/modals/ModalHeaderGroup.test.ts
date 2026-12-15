import { mount } from '@vue/test-utils'
import ModalHeaderGroup from '~/components/modals/ModalHeaderGroup.vue'

describe('ModalHeaderGroup', () => {
    it('renders the slot', () => {
        const wrapper = mount(ModalHeaderGroup, { slots: { default: '<h2>Title</h2>' } })
        expect(wrapper.find('h2').text()).toBe('Title')
    })

    it('only applies the centering classes when centered', () => {
        expect(mount(ModalHeaderGroup).classes()).not.toContain('text-center')
        expect(mount(ModalHeaderGroup, { props: { centered: true } }).classes()).toContain('text-center')
    })
})
