import { mount } from '@vue/test-utils'
import MissingImage from '@/components/images/MissingImage.vue'
import DropdownSelectItem from '@/components/dropdowns/DropdownSelectItem.vue'
import Icon from '@/components/icons/Icon.vue'
import { SelectType, SelectActiveStyle, SelectSize } from '@/models/enums/selects'
import { useDSConfig } from '@/composables/useDSConfig'

const factory = (props: Record<string, any> = {}) => {
    return mount(DropdownSelectItem, {
        props,
        global: {
            stubs: {
                Icon,
            },
        },
    })
}

describe('DropdownSelectItem.vue', () => {
    it('renders the component properly', () => {
        const wrapper = factory()
        expect(wrapper.exists()).toBe(true)
    })

    it('is a focusable option that emits click on Enter and Space', async () => {
        const wrapper = factory({ text: 'Option' })

        expect(wrapper.attributes('role')).toBe('option')
        expect(wrapper.attributes('tabindex')).toBe('0')

        await wrapper.trigger('keydown', { key: 'Enter' })
        await wrapper.trigger('keydown', { key: ' ' })

        expect(wrapper.emitted('click')).toHaveLength(2)
    })

    it('is not focusable and does not emit click on keyboard when disabled', async () => {
        const wrapper = factory({ text: 'Option', disabled: true })

        expect(wrapper.attributes('tabindex')).toBe('-1')

        await wrapper.trigger('keydown', { key: 'Enter' })

        expect(wrapper.emitted('click')).toBeUndefined()
    })

    it('displays the provided text', () => {
        const wrapper = factory({ text: 'Test Item' })
        expect(wrapper.text()).toContain('Test Item')
    })

    it('renders an icon when type is ICON', () => {
        const wrapper = factory({
            type: SelectType.ICON,
            icon: 'mdi:check',
        })

        const icon = wrapper.findComponent(Icon)
        expect(icon.exists()).toBe(true)
        expect(icon.props('name')).toBe('mdi:check')
    })

    it('renders a user component when type is USER', () => {
        const wrapper = factory({
            type: SelectType.USER,
            userDisplayName: 'John Doe',
        })

        expect(wrapper.text()).toContain('John Doe')
    })

    it('renders the image when imgUrl is provided and image loads', () => {
        const wrapper = factory({
            type: SelectType.IMAGE,
            imgUrl: 'https://example.com/image.png',
            alt: 'Test image',
        })

        const img = wrapper.find('img')
        expect(img.exists()).toBe(true)
        expect(img.attributes('src')).toBe('https://example.com/image.png')
        expect(img.attributes('alt')).toBe('Test image')
    })

    it('renders fallback image when img fails to load', async () => {
        const wrapper = factory({
            type: SelectType.IMAGE,
            imgUrl: 'broken.png',
            alt: 'Broken',
        })

        const img = wrapper.find('img')
        expect(img.exists()).toBe(true)

        await img.trigger('error')
        await wrapper.vm.$nextTick()

        expect(wrapper.find('img').exists()).toBe(false)
        expect(wrapper.findComponent(MissingImage).exists()).toBe(true)
        expect(wrapper.findComponent(MissingImage).attributes('aria-label')).toBe('Broken')
    })

    it('renders fallback image when imgUrl is not provided', () => {
        const wrapper = factory({
            type: SelectType.IMAGE,
        })

        expect(wrapper.find('img').exists()).toBe(false)
        expect(wrapper.findComponent(MissingImage).exists()).toBe(true)
    })

    it('applies selected styling when isSelected is true and activeStyle is FILL', () => {
        const wrapper = factory({
            isSelected: true,
            activeStyle: SelectActiveStyle.FILL,
        })

        expect(wrapper.classes()).toContain('bg-background-primary-brand-active')
    })

    it('renders check icon when isSelected and activeStyle is CHECK', () => {
        const wrapper = factory({
            isSelected: true,
            activeStyle: SelectActiveStyle.CHECK,
        })

        const icon = wrapper.findComponent(Icon)
        expect(icon.exists()).toBe(true)
        expect(icon.props('name')).toBe('mdi:check')
    })

    it('renders as an anchor tag when "to" prop is provided', () => {
        const wrapper = factory({
            to: '/home',
        })

        expect(wrapper.element.tagName).toBe('A')
        expect(wrapper.attributes('href')).toBe('/home')
    })

    it('emits a click event when clicked', async () => {
        const wrapper = factory()
        await wrapper.trigger('click')

        expect(wrapper.emitted('click')).toBeTruthy()
    })
})

describe('DropdownSelectItem.vue size', () => {
    it('keeps a single size on every screen when responsiveSize is not set', () => {
        const html = factory().html()
        expect(html).not.toContain('lg:py-2')
    })

    it('uses LG on mobile and MD from lg up when responsiveSize is true', () => {
        const html = factory({ responsiveSize: true }).html()
        expect(html).toContain('py-3')
        expect(html).toContain('lg:py-2')
    })

    it('follows the global config unless responsiveSize is set', () => {
        const dsConfig = useDSConfig()
        dsConfig.forms.responsiveSize = true

        try {
            const html = factory().html()
            expect(html).toContain('lg:py-2')

            const htmlOff = factory({ responsiveSize: false }).html()
            expect(htmlOff).not.toContain('lg:py-2')
        } finally {
            dsConfig.forms.responsiveSize = false
        }
    })

    it.each([
        [SelectSize.MD, 'py-2', 'py-3'],
        [SelectSize.LG, 'py-3', 'py-2'],
    ])('keeps a fixed padding when size is %s', (size, expected, notExpected) => {
        const html = factory({ size }).html()
        expect(html).toContain(expected)
        expect(html).not.toContain(notExpected)
    })
})
