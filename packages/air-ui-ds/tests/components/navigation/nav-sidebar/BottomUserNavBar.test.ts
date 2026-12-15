import { mount } from '@vue/test-utils'
import BottomUserNavBar from '~/components/navigation/nav-sidebar/BottomUserNavBar.vue'

const factory = (props = {}) =>
    mount(BottomUserNavBar, {
        props,
        global: {
            stubs: {
                DropdownMenu: {
                    template: '<div><slot name="activator" /><slot name="items" :onClose="() => {}" /></div>',
                },
                User: { props: ['displayName'], template: '<span class="user">{{ displayName }}</span>' },
                DropdownMenuItem: {
                    props: ['text'],
                    emits: ['click'],
                    template: '<button class="item" @click="$emit(\'click\')">{{ text }}</button>',
                },
            },
        },
    })

describe('BottomUserNavBar', () => {
    it('shows the user display name', () => {
        expect(factory({ userDisplayName: 'Ada' }).get('.user').text()).toBe('Ada')
    })

    it('renders the default menu items', () => {
        expect(
            factory()
                .findAll('.item')
                .map((i) => i.text()),
        ).toEqual(['Account settings', 'Support', 'Logout'])
    })

    it('runs the item callback on click', async () => {
        const callback = vi.fn()
        const wrapper = factory({ menuItems: [{ text: 'Logout', callback }] })
        await wrapper.get('.item').trigger('click')
        expect(callback).toHaveBeenCalledOnce()
    })

    it('does not fail when the item has no callback', async () => {
        const wrapper = factory({ menuItems: [{ text: 'Support' }] })
        await expect(wrapper.get('.item').trigger('click')).resolves.not.toThrow()
    })
})
