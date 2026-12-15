import { mount } from '@vue/test-utils'
import NavSidebarMenuItemsTree from '~/components/navigation/nav-sidebar/NavSidebarMenuItemsTree.vue'

const stubs = {
    Divider: { template: '<hr class="divider" />' },
    NavSidebarMenuSectionTitle: { props: ['text'], template: '<h4 class="section">{{ text }}</h4>' },
    NavSidebarMenuItem: {
        props: ['text', 'showDropdownArrow', 'isOpen', 'level'],
        emits: ['click'],
        template:
            '<button class="item" :data-arrow="showDropdownArrow" :data-open="isOpen" @click="$emit(\'click\')">{{ text }}</button>',
    },
    VerticalExpansionTransition: { template: '<div class="children"><slot /></div>' },
}

const factory = (props = {}) => mount(NavSidebarMenuItemsTree, { props, global: { stubs } })

const items = [
    { text: 'Home', to: '/' },
    { text: 'Docs', children: [{ text: 'Intro' }, { text: 'Guide', children: [{ text: 'Deep' }] }] },
]

describe('NavSidebarMenuItemsTree', () => {
    it('renders items, dividers and section titles', () => {
        const wrapper = factory({
            items: [{ text: 'Main', isSectionTitle: true }, { isDivider: true }, { text: 'Home' }],
        })
        expect(wrapper.find('.section').text()).toBe('Main')
        expect(wrapper.find('.divider').exists()).toBe(true)
        expect(wrapper.find('.item').text()).toBe('Home')
    })

    it('renders nested children recursively', () => {
        const texts = factory({ items })
            .findAll('.item')
            .map((i) => i.text())
        expect(texts).toEqual(['Home', 'Docs', 'Intro', 'Guide', 'Deep'])
    })

    it('stops rendering children at the third level', () => {
        const wrapper = factory({ items: [{ text: 'A', children: [{ text: 'B' }] }], level: 3 })
        expect(wrapper.findAll('.item')).toHaveLength(1)
    })

    it('does not render children when collapsed', () => {
        const wrapper = factory({ items, isCollapsed: true })
        expect(wrapper.findAll('.item').map((i) => i.text())).toEqual(['Home', 'Docs'])
    })

    it('shows the dropdown arrow only on items with children', () => {
        const [home, docs] = factory({ items }).findAll('.item')
        expect(home!.attributes('data-arrow')).toBe('false')
        expect(docs!.attributes('data-arrow')).toBe('true')
    })

    it('marks items open from openItems by path key', () => {
        const wrapper = factory({ items, openItems: { '1': true, '1-1': true } })
        const states = wrapper.findAll('.item').map((i) => i.attributes('data-open'))
        expect(states).toEqual(['false', 'true', 'false', 'true', 'false'])
    })

    it('emits toggle with the path of an item with children', async () => {
        const wrapper = factory({ items })
        await wrapper.findAll('.item')[1]!.trigger('click')
        expect(wrapper.emitted('toggle')).toEqual([[[1]]])
    })

    it('bubbles toggle from nested levels with the full path', async () => {
        const wrapper = factory({ items })
        await wrapper.findAll('.item')[3]!.trigger('click') // Guide
        expect(wrapper.emitted('toggle')).toEqual([[[1, 1]]])
    })

    it('does not emit toggle for leaf items', async () => {
        const wrapper = factory({ items })
        await wrapper.findAll('.item')[0]!.trigger('click')
        expect(wrapper.emitted('toggle')).toBeUndefined()
    })

    it('draws the guide line only on nested, expanded levels', () => {
        const guide = (props = {}) =>
            factory({ items: [{ text: 'A' }], ...props })
                .find('.pointer-events-none')
                .exists()
        expect(guide({ level: 1 })).toBe(false)
        expect(guide({ level: 2 })).toBe(true)
        expect(guide({ level: 2, isCollapsed: true })).toBe(false)
        expect(guide({ level: 2, showNestedLevelGuide: false })).toBe(false)
    })

    it('indents deeper levels', () => {
        expect(factory({ level: 2 }).classes()).toContain('ml-4')
        expect(factory({ level: 3 }).classes()).toContain('ml-8')
        expect(factory({ level: 1 }).classes()).not.toContain('ml-4')
    })
})
