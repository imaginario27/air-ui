import { mount } from '@vue/test-utils'
import DropdownMenuContextItemsTree from '~/components/dropdowns/DropdownMenuContextItemsTree.vue'

const stubs = {
    Divider: { template: '<hr />' },
    DropdownSectionItem: { props: ['text'], template: '<h3 class="section">{{ text }}</h3>' },
    DropdownMenu: { template: '<div class="nested"><slot name="activator" /></div>' },
    DropdownMenuContextItem: {
        props: ['text', 'hasNestedLevels', 'disabled', 'actionType'],
        emits: ['click', 'close'],
        template: '<button class="item" :disabled="disabled" @click="$emit(\'click\', true)">{{ text }}</button>',
    },
}

const factory = (props = {}) => mount(DropdownMenuContextItemsTree, { props, global: { stubs } })

describe('DropdownMenuContextItemsTree', () => {
    it('renders dividers, sections and items', () => {
        const wrapper = factory({
            items: [{ text: 'Section', sectionTitle: true }, { divider: true }, { text: 'Open' }],
        })
        expect(wrapper.find('.section').text()).toBe('Section')
        expect(wrapper.find('hr').exists()).toBe(true)
        expect(wrapper.find('.item').text()).toBe('Open')
    })

    it('calls the item callback with the click payload', async () => {
        const callback = vi.fn()
        const wrapper = factory({ items: [{ text: 'Open', callback }] })
        await wrapper.get('.item').trigger('click')
        expect(callback).toHaveBeenCalledWith(true)
    })

    it('renders items with children as a nested menu', () => {
        const wrapper = factory({ items: [{ text: 'More', children: [{ text: 'Child' }] }] })
        expect(wrapper.find('.nested').exists()).toBe(true)
    })

    it('stops nesting at the third level', () => {
        const wrapper = factory({ level: 3, items: [{ text: 'More', children: [{ text: 'Child' }] }] })
        expect(wrapper.find('.nested').exists()).toBe(false)
        expect(wrapper.find('.item').exists()).toBe(true)
    })

    it('propagates disabled from the tree and from the item', () => {
        const wrapper = factory({ items: [{ text: 'A' }, { text: 'B', disabled: true }] })
        expect(wrapper.findAll('.item').map((i) => i.attributes('disabled') !== undefined)).toEqual([false, true])
        expect(
            factory({ disabled: true, items: [{ text: 'A' }] })
                .get('.item')
                .attributes('disabled'),
        ).toBeDefined()
    })
})
