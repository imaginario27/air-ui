import { mount } from '@vue/test-utils'
import Author from '~/components/users/Author.vue'

describe('Author', () => {
    it('renders the default name', () => {
        expect(mount(Author).text()).toContain('John Doe')
    })

    it('renders name and role', () => {
        const wrapper = mount(Author, { props: { name: 'Ada Lovelace', role: 'Engineer' } })
        expect(wrapper.text()).toContain('Ada Lovelace')
        expect(wrapper.text()).toContain('Engineer')
    })

    it('does not render a role element without role', () => {
        const wrapper = mount(Author, { props: { name: 'Ada' } })
        expect(wrapper.findAll('span.text-text-neutral-subtle')).toHaveLength(0)
    })

    it('shows a separator only with horizontal details', () => {
        const props = { name: 'Ada', role: 'Engineer' }
        expect(mount(Author, { props: { ...props, detailsOrientation: Orientation.HORIZONTAL } }).text()).toContain('|')
        expect(mount(Author, { props: { ...props, detailsOrientation: Orientation.VERTICAL } }).text()).not.toContain(
            '|',
        )
    })

    it('stacks vertically and centers when requested', () => {
        const wrapper = mount(Author, {
            props: { layoutOrientation: Orientation.VERTICAL, verticalLayoutAlign: Align.CENTER },
        })
        expect(wrapper.classes()).toEqual(expect.arrayContaining(['flex-col', 'items-center', 'text-center']))
    })

    it('scales the name text with the size', () => {
        const nameClass = (size: AvatarSize) => mount(Author, { props: { size } }).find('span.font-semibold').classes()
        expect(nameClass(AvatarSize.XS)).toContain('text-xs')
        expect(nameClass(AvatarSize.MD)).toContain('text-base')
    })
})
