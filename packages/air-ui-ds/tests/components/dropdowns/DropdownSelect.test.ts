import { mount } from '@vue/test-utils'
import MissingImage from '@/components/images/MissingImage.vue'
import DropdownSelect from '@/components/dropdowns/DropdownSelect.vue'
import Spinner from '@/components/spinners/Spinner.vue'
import Icon from '@/components/icons/Icon.vue'
import User from '@/components/users/User.vue'
import ActionIconButton from '@/components/buttons/ActionIconButton.vue'
import { SelectType, SelectSize } from '@/models/enums/selects'
import { nextTick } from 'vue'
import { useDSConfig } from '@/composables/useDSConfig'

const options = [
    { text: 'Option 1', value: '1' },
    { text: 'Option 2', value: '2' },
    { text: 'Option 3', value: '3' },
]

const factory = (props: Record<string, any> = {}) => {
    return mount(DropdownSelect, {
        props: {
            options,
            ...props,
        },
        global: {
            stubs: {
                DropdownSelectItem: {
                    template: '<div class="stubbed-item" @click="$emit(`click`)">{{ text }}</div>',
                    props: [
                        'text',
                        'icon',
                        'customIcon',
                        'userDisplayName',
                        'userProfileImg',
                        'imgUrl',
                        'alt',
                        'helpText',
                        'isSelected',
                        'activeStyle',
                        'to',
                        'isExternal',
                        'type',
                        'disabled',
                    ],
                },
                DropdownSectionItem: {
                    template: '<div class="stubbed-section-item">{{ text }}</div>',
                    props: ['text', 'icon'],
                },
                DropdownMenu: {
                    template: `
                        <div>
                            <slot name="activator" :onClick="() => {}" :isOpen="true" />
                            <slot name="items" :onClose="() => {}" />
                        </div>
                    `,
                },
                User: {
                    template: '<div class="stubbed-user" />',
                },
                Icon,
            },
        },
    })
}

describe('DropdownSelect.vue', () => {
    it('renders the component properly', () => {
        const wrapper = factory()
        expect(wrapper.exists()).toBe(true)
    })

    it('displays the selected option text when modelValue is set', () => {
        const wrapper = factory({ modelValue: '2' })
        expect(wrapper.text()).toContain('Option 2')
    })

    it('renders the first option when modelValue is null (fallback behavior)', () => {
        const wrapper = factory({ modelValue: null })
        expect(wrapper.text()).toContain('Option 1')
    })

    it('emits update:modelValue when option is clicked', async () => {
        const wrapper = factory()
        await wrapper.find('.select-box').trigger('click')
        const option = wrapper.findAll('.stubbed-item')[1]
        await option.trigger('click')

        expect(wrapper.emitted('update:modelValue')).toBeTruthy()
        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['2'])
    })

    it('handles multiple selection with deselect', async () => {
        const wrapper = factory({
            multiple: true,
            modelValue: ['1'],
        })

        await wrapper.find('.select-box').trigger('click')
        const option = wrapper.findAll('.stubbed-item')[0]
        await option.trigger('click')

        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([[]])
    })

    it('adds option in multiple selection mode', async () => {
        const wrapper = factory({
            multiple: true,
            modelValue: [],
        })

        await wrapper.find('.select-box').trigger('click')
        const option = wrapper.findAll('.stubbed-item')[1]
        await option.trigger('click')

        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['2']])
    })

    it('does not allow interaction when disabled', async () => {
        const wrapper = factory({ disabled: true })
        await wrapper.find('.select-box').trigger('click')

        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    })

    it('filters options when search is enabled', async () => {
        const wrapper = factory({ filterable: true })
        await wrapper.find('.select-box').trigger('click')

        const searchInput = wrapper.find('input[type="text"]')
        await searchInput.setValue('Option 2')

        const filtered = (wrapper.vm as any).filteredOptions
        expect(filtered.length).toBe(1)
        expect(filtered[0].text).toBe('Option 2')
    })

    it('shows loading spinner and text when isLoading is true', () => {
        const wrapper = factory({ isLoading: true })
        expect(wrapper.text()).toContain('Loading options...')
    })

    it('forwards spinnerVariant and spinnerUseOpacity to the Spinner', () => {
        const wrapper = factory({
            isLoading: true,
            spinnerVariant: SpinnerVariant.DOTS_3_BOUNCE,
            spinnerUseOpacity: false,
        })
        const spinner = wrapper.findComponent(Spinner)

        expect(spinner.props('variant')).toBe(SpinnerVariant.DOTS_3_BOUNCE)
        expect(spinner.props('useOpacity')).toBe(false)
    })

    it('renders icon when type is ICON', async () => {
        const iconOptions = [{ text: 'With Icon', value: 'icon-1', icon: 'mdi:star' }]

        const wrapper = factory({
            options: iconOptions,
            modelValue: 'icon-1',
            type: SelectType.ICON,
        })

        await nextTick()

        const icon = wrapper.findComponent(Icon)
        expect(icon.exists()).toBe(true)
        expect(icon.props('name')).toBe('mdi:star')
    })

    it('renders custom image when type is IMAGE', async () => {
        const imgOptions = [{ text: 'With Img', value: 'img-1', imgUrl: 'path/to/img.png', alt: 'Alt text' }]

        const wrapper = factory({
            options: imgOptions,
            modelValue: 'img-1',
            type: SelectType.IMAGE,
        })

        await nextTick()

        const img = wrapper.find('img')
        expect(img.exists()).toBe(true)
        expect(img.attributes('src')).toBe('path/to/img.png')
        expect(img.attributes('alt')).toBe('Alt text')
    })

    it('renders fallback image when image load fails', async () => {
        const imgOptions = [{ text: 'With Img', value: 'img-1', imgUrl: 'broken.png', alt: 'fallback alt' }]

        const wrapper = factory({
            options: imgOptions,
            modelValue: 'img-1',
            type: SelectType.IMAGE,
        })

        await nextTick()

        const img = wrapper.find('img')
        await img.trigger('error')
        await nextTick()

        expect(wrapper.find('img').exists()).toBe(false)
        expect(wrapper.findComponent(MissingImage).exists()).toBe(true)
    })

    it('renders user profile when type is USER', async () => {
        const userOptions = [{ userDisplayName: 'testuser', userProfileImg: 'avatar.png', value: 'user-1' }]

        const wrapper = factory({
            options: userOptions,
            modelValue: 'user-1',
            type: SelectType.USER,
        })

        await nextTick()
        expect(wrapper.findComponent(User).exists()).toBe(true)
    })

    it('clears selected options when clear button is clicked', async () => {
        const wrapper = factory({
            multiple: true,
            modelValue: ['1', '2'],
        })

        await wrapper.find('.select-box').trigger('click')

        const clearBtn = wrapper.findComponent(ActionIconButton)
        expect(clearBtn.exists()).toBe(true)

        await clearBtn.trigger('click')

        const selected = (wrapper.vm as any).selected
        expect(selected).toEqual([])
        expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[]])
    })

    it('renders no results found text when filtering yields no matches', async () => {
        const wrapper = factory({ filterable: true })
        await wrapper.find('.select-box').trigger('click')

        const input = wrapper.find('input[type="text"]')
        await input.setValue('Nonexistent Option')

        expect(wrapper.text()).toContain('No results found')
    })

    it('deselects single option if allowDeselect is true and option is reselected', async () => {
        const wrapper = factory({
            modelValue: '1',
            allowDeselect: true,
        })

        await wrapper.find('.select-box').trigger('click')
        const option = wrapper.findAll('.stubbed-item')[0]
        await option.trigger('click')

        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([null])
    })

    it('does not emit update:modelValue when a disabled option is clicked', async () => {
        const wrapper = factory({
            options: [
                { text: 'Option 1', value: '1' },
                { text: 'Option 2', value: '2', disabled: true },
            ],
        })

        await wrapper.find('.select-box').trigger('click')
        const disabledOption = wrapper.findAll('.stubbed-item')[1]
        await disabledOption!.trigger('click')

        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    })

    it('renders section title options using DropdownSectionItem', async () => {
        const wrapper = factory({
            options: [
                { sectionTitle: true, text: 'Section A', value: 'section-a' },
                { text: 'Option 1', value: '1' },
            ],
        })

        await wrapper.find('.select-box').trigger('click')
        await nextTick()

        expect(wrapper.find('.stubbed-section-item').exists()).toBe(true)
        expect(wrapper.find('.stubbed-section-item').text()).toContain('Section A')
    })

    it('has role="combobox" with aria-haspopup on the select trigger', () => {
        const wrapper = factory()
        const selectBox = wrapper.find('.select-box')

        expect(selectBox.attributes('role')).toBe('combobox')
        expect(selectBox.attributes('aria-haspopup')).toBe('listbox')
    })

    it('sets tabindex="0" on trigger when not disabled', () => {
        const wrapper = factory()
        expect(wrapper.find('.select-box').attributes('tabindex')).toBe('0')
    })

    it('sets tabindex="-1" on trigger when disabled', () => {
        const wrapper = factory({ disabled: true })
        expect(wrapper.find('.select-box').attributes('tabindex')).toBe('-1')
    })

    it('uses default clearSelectionAriaLabel on clear button', async () => {
        const wrapper = factory({
            multiple: true,
            modelValue: ['1', '2'],
        })

        await wrapper.find('.select-box').trigger('click')

        const clearBtn = wrapper.findComponent(ActionIconButton)
        expect(clearBtn.exists()).toBe(true)
        expect(clearBtn.props('ariaLabel')).toBe('Clear selection')
    })

    it('forwards custom clearSelectionAriaLabel to clear button', async () => {
        const wrapper = factory({
            multiple: true,
            modelValue: ['1', '2'],
            clearSelectionAriaLabel: 'Limpiar selección',
        })

        await wrapper.find('.select-box').trigger('click')

        const clearBtn = wrapper.findComponent(ActionIconButton)
        expect(clearBtn.props('ariaLabel')).toBe('Limpiar selección')
    })

    describe('global config', () => {
        afterEach(() => {
            const config = useDSConfig()
            config.forms.selectPlaceholderText = () => 'Select an option'
            config.forms.searchText = () => 'Search...'
            config.forms.noResultsText = () => 'No results found'
            config.forms.loadingOptionsText = () => 'Loading options...'
            config.forms.clearSelectionText = () => 'Clear selection'
        })

        it('uses useDSConfig().forms.selectPlaceholderText() as the default placeholder', async () => {
            useDSConfig().forms.selectPlaceholderText = () => 'Elige una opción'

            const wrapper = factory({ modelValue: null, options: [] })
            await nextTick()
            expect(wrapper.text()).toContain('Elige una opción')
        })

        it('lets the placeholder prop win over a global config override', async () => {
            useDSConfig().forms.selectPlaceholderText = () => 'Elige una opción'

            const wrapper = factory({ modelValue: null, options: [], placeholder: 'Pick one' })
            await nextTick()
            expect(wrapper.text()).toContain('Pick one')
            expect(wrapper.text()).not.toContain('Elige una opción')
        })

        it('uses useDSConfig().forms.loadingOptionsText() as the default loading text', () => {
            useDSConfig().forms.loadingOptionsText = () => 'Cargando...'

            const wrapper = factory({ isLoading: true })
            expect(wrapper.text()).toContain('Cargando...')
        })

        it('uses useDSConfig().forms.noResultsText() as the default no-results text', async () => {
            useDSConfig().forms.noResultsText = () => 'Sin resultados'

            const wrapper = factory({ filterable: true })
            await wrapper.find('.select-box').trigger('click')

            const input = wrapper.find('input[type="text"]')
            await input.setValue('Nonexistent Option')

            expect(wrapper.text()).toContain('Sin resultados')
        })

        it('uses useDSConfig().forms.clearSelectionText() as the default clear button aria label', async () => {
            useDSConfig().forms.clearSelectionText = () => 'Limpiar selección'

            const wrapper = factory({ multiple: true, modelValue: ['1', '2'] })
            await wrapper.find('.select-box').trigger('click')

            const clearBtn = wrapper.findComponent(ActionIconButton)
            expect(clearBtn.props('ariaLabel')).toBe('Limpiar selección')
        })
    })
})

describe('DropdownSelect.vue size', () => {
    it('keeps a single size on every screen when responsiveSize is not set', () => {
        const html = factory().html()
        expect(html).not.toContain('lg:min-h-[36px]')
    })

    it('uses LG on mobile and MD from lg up when responsiveSize is true', () => {
        const html = factory({ responsiveSize: true }).html()
        expect(html).toContain('min-h-[44px]')
        expect(html).toContain('lg:min-h-[36px]')
    })

    it('follows the global config unless responsiveSize is set', () => {
        const dsConfig = useDSConfig()
        dsConfig.forms.responsiveSize = true

        try {
            const html = factory().html()
            expect(html).toContain('lg:min-h-[36px]')

            const htmlOff = factory({ responsiveSize: false }).html()
            expect(htmlOff).not.toContain('lg:min-h-[36px]')
        } finally {
            dsConfig.forms.responsiveSize = false
        }
    })

    it.each([
        [SelectSize.MD, 'min-h-[36px]', 'min-h-[44px]'],
        [SelectSize.LG, 'min-h-[44px]', 'min-h-[36px]'],
    ])('keeps a fixed height when size is %s', (size, expected, notExpected) => {
        const html = factory({ size }).html()
        expect(html).toContain(expected)
        expect(html).not.toContain(notExpected)
    })

    it('forwards the size to the items', () => {
        expect(factory().find('.stubbed-item').attributes('size')).toBe(SelectSize.MD)
        expect(factory({ size: SelectSize.LG }).find('.stubbed-item').attributes('size')).toBe(SelectSize.LG)
    })

    it('forwards the resolved responsiveSize to the items', () => {
        expect(factory().find('.stubbed-item').attributes('responsivesize')).toBe('false')
        expect(factory({ responsiveSize: true }).find('.stubbed-item').attributes('responsivesize')).toBe('true')
    })
})

describe('DropdownSelect.vue virtualized', () => {
    const manyOptions = Array.from({ length: 5000 }, (_, index) => ({ text: `Option ${index}`, value: `v-${index}` }))

    const scrollTo = async (wrapper: ReturnType<typeof factory>, top: number) => {
        const scroller = wrapper.find('[role="listbox"]').element.parentElement as HTMLElement
        scroller.scrollTop = top
        await wrapper.find('[role="listbox"]').element.parentElement!.dispatchEvent(new Event('scroll'))
        await nextTick()
    }

    it('renders every option by default', () => {
        const wrapper = factory({ options: manyOptions.slice(0, 200) })

        expect(wrapper.findAll('.stubbed-item')).toHaveLength(200)
        expect(wrapper.find('[role="listbox"]').attributes('style')).toBeUndefined()
    })

    it('renders only a window of the options when virtualized', () => {
        const wrapper = factory({ options: manyOptions, virtualized: true })
        const rendered = wrapper.findAll('.stubbed-item')

        expect(rendered.length).toBeGreaterThan(0)
        expect(rendered.length).toBeLessThan(30)
        expect(rendered[0]!.text()).toBe('Option 0')
        expect(wrapper.find('[role="listbox"]').attributes('style')).toContain(`height: ${5000 * 36}px`)
    })

    it('uses the LG row height and lets virtualItemHeight override it', () => {
        const lg = factory({ options: manyOptions, virtualized: true, size: SelectSize.LG })
        expect(lg.find('[role="listbox"]').attributes('style')).toContain(`height: ${5000 * 44}px`)

        const custom = factory({ options: manyOptions, virtualized: true, virtualItemHeight: 60 })
        expect(custom.find('[role="listbox"]').attributes('style')).toContain(`height: ${5000 * 60}px`)
        expect(custom.find('.stubbed-item').attributes('style')).toContain('height: 60px')
    })

    it('renders the rows of the scrolled position and keeps absolute indexes in aria', async () => {
        const wrapper = factory({ options: manyOptions, virtualized: true })

        await scrollTo(wrapper, 36 * 2000)

        const rendered = wrapper.findAll('.stubbed-item')
        expect(rendered.map((row) => row.text())).toContain('Option 2000')
        expect(rendered.map((row) => row.text())).not.toContain('Option 0')

        const row = rendered.find((item) => item.text() === 'Option 2000')!
        expect(row.attributes('aria-posinset')).toBe('2001')
        expect(row.attributes('aria-setsize')).toBe('5000')
    })

    it('emits the value of a row rendered after scrolling', async () => {
        const wrapper = factory({ options: manyOptions, virtualized: true })

        await scrollTo(wrapper, 36 * 3000)
        await wrapper
            .findAll('.stubbed-item')
            .find((item) => item.text() === 'Option 3000')!
            .trigger('click')

        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['v-3000'])
    })

    it('filters the whole list and goes back to the top', async () => {
        const wrapper = factory({ options: manyOptions, virtualized: true, filterable: true })

        await scrollTo(wrapper, 36 * 2000)
        await wrapper.find('input[type="text"]').setValue('Option 4999')

        expect(wrapper.findAll('.stubbed-item').map((row) => row.text())).toEqual(['Option 4999'])
    })

    it('moves the focus with the arrow keys across rows that are not rendered yet', async () => {
        const wrapper = factory({ options: manyOptions, virtualized: true })
        const firstRow = wrapper.find('.stubbed-item')

        await firstRow.trigger('keydown', { key: 'End' })
        await nextTick()

        expect(wrapper.findAll('.stubbed-item').map((row) => row.text())).toContain('Option 4999')
    })
})
