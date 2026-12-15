import { mount } from '@vue/test-utils'
import Chip from '@/components/chips/Chip.vue'
import { ChipActiveStyle, ChipSize } from '@/models/enums/chips'
import Icon from '~/components/icons/Icon.vue'
import { useDSConfig } from '@/composables/useDSConfig'

const factory = (props = {}) => mount(Chip, { props })

describe('Chip.vue', () => {
    it('renders the text in a toggle button', () => {
        const wrapper = factory({ text: 'Design' })
        const button = wrapper.find('button')

        expect(button.text()).toBe('Design')
        expect(button.attributes('type')).toBe('button')
    })

    it('uses "Chip" as default text', () => {
        expect(factory().text()).toBe('Chip')
    })

    it('renders an icon only when icon is set', () => {
        expect(factory().findComponent(Icon).exists()).toBe(false)
        expect(factory({ icon: 'mdi:tag' }).findComponent(Icon).props('name')).toBe('mdi:tag')
    })

    describe('selection', () => {
        it('exposes the selected state with aria-pressed', () => {
            expect(factory().find('button').attributes('aria-pressed')).toBe('false')
            expect(factory({ modelValue: true }).find('button').attributes('aria-pressed')).toBe('true')
        })

        it('emits the opposite value on click', async () => {
            const wrapper = factory({ modelValue: false })

            await wrapper.find('button').trigger('click')
            expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true])

            await wrapper.setProps({ modelValue: true })
            await wrapper.find('button').trigger('click')
            expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([false])
        })

        it('fills the chip with the brand color when selected', () => {
            const selected = factory({ modelValue: true }).classes()
            const unselected = factory().classes()

            expect(selected).toContain('bg-background-primary-brand-default')
            expect(unselected).not.toContain('bg-background-primary-brand-default')
            expect(unselected).toContain('border-border-default')
        })
    })

    describe('activeStyle', () => {
        it.each([
            [ChipActiveStyle.PRIMARY_BRAND_FILLED, 'bg-background-primary-brand-default'],
            [ChipActiveStyle.SECONDARY_BRAND_FILLED, 'bg-background-secondary-brand-default'],
            [ChipActiveStyle.NEUTRAL_FILLED, 'bg-background-neutral-bold'],
        ])('fills a selected chip with %s', (activeStyle, expectedClass) => {
            const classes = factory({ modelValue: true, activeStyle }).classes()

            expect(classes).toContain(expectedClass)
            expect(classes).toContain('text-text-neutral-on-filled')
        })

        it('uses the primary brand style by default', () => {
            expect(factory({ modelValue: true }).classes()).toContain('bg-background-primary-brand-default')
        })

        it.each(Object.values(ChipActiveStyle))('does not apply %s while unselected', (activeStyle) => {
            const classes = factory({ activeStyle }).classes()

            expect(classes).toContain('border-border-default')
            expect(classes.some((name) => name.startsWith('bg-background-') && name.endsWith('-default'))).toBe(false)
        })
    })

    describe('size', () => {
        it.each([
            [ChipSize.SM, 'h-[24px]', 'text-xs', 'xs'],
            [ChipSize.MD, 'h-[32px]', 'text-sm', 'sm'],
            [ChipSize.LG, 'h-[40px]', 'text-base', 'md'],
        ])('applies the %s size', (size, height, text, iconSize) => {
            const wrapper = factory({ size, icon: 'mdi:tag' })

            expect(wrapper.classes()).toContain(height)
            expect(wrapper.classes()).toContain(text)
            expect(wrapper.findComponent(Icon).props('size')).toBe(iconSize)
        })

        it('uses the MD size by default', () => {
            expect(factory().classes()).toContain('h-[32px]')
        })

        it.each([
            [ChipSize.SM, 'w-[22px]'],
            [ChipSize.MD, 'w-[28px]'],
            [ChipSize.LG, 'w-[34px]'],
        ])('sizes the remove button for %s', (size, width) => {
            const wrapper = factory({ size, removable: true })

            expect(wrapper.findAll('button')[1]!.classes()).toContain(width)
        })
    })

    describe('removable', () => {
        it('has no remove button by default', () => {
            expect(factory().findAll('button')).toHaveLength(1)
        })

        it('emits remove without toggling the selection', async () => {
            const wrapper = factory({ removable: true })

            await wrapper.findAll('button')[1]!.trigger('click')

            expect(wrapper.emitted('remove')).toHaveLength(1)
            expect(wrapper.emitted('update:modelValue')).toBeFalsy()
        })

        it('names the remove button after the chip', () => {
            const wrapper = factory({ removable: true, text: 'Design' })

            expect(wrapper.findAll('button')[1]!.attributes('aria-label')).toBe('Remove Design')
        })

        it('takes the remove label from removeAriaLabel and from the DS config', () => {
            const custom = factory({ removable: true, removeAriaLabel: 'Quitar' })
            expect(custom.findAll('button')[1]!.attributes('aria-label')).toBe('Quitar')

            const dsConfig = useDSConfig()
            const original = dsConfig.actions.removeText
            dsConfig.actions.removeText = () => 'Eliminar'

            try {
                const wrapper = factory({ removable: true, text: 'Diseño' })
                expect(wrapper.findAll('button')[1]!.attributes('aria-label')).toBe('Eliminar Diseño')
            } finally {
                dsConfig.actions.removeText = original
            }
        })
    })

    describe('disabled', () => {
        it('disables every button and does not toggle', async () => {
            const wrapper = factory({ disabled: true, removable: true })

            wrapper.findAll('button').forEach((button) => expect(button.attributes('disabled')).toBeDefined())

            await wrapper.find('button').trigger('click')
            expect(wrapper.emitted('update:modelValue')).toBeFalsy()
        })

        it('looks disabled', () => {
            expect(factory({ disabled: true }).classes()).toContain('opacity-disabled')
        })
    })
})
