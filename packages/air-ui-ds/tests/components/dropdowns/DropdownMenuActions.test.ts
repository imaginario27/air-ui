import { mount } from '@vue/test-utils'
import DropdownMenuActions from '~/components/dropdowns/DropdownMenuActions.vue'

describe('DropdownMenuActions', () => {
    it('renders its slot content', () => {
        const wrapper = mount(DropdownMenuActions, { slots: { default: '<button>Save</button>' } })
        expect(wrapper.find('button').text()).toBe('Save')
    })
})
