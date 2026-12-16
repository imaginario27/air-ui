import { mount } from '@vue/test-utils'
import { GlowColorMode, GlowTrigger, GlowType } from '@/models/enums/glow'
import { nextTick, ref } from 'vue'
import ColorPickerField from '@/components/forms/fields/ColorPickerField.vue'
import { ColorPickerFormat } from '@/models/enums/colorPickers'
import { PickerVariant } from '@/models/enums/calendars'
import { Position } from '@/models/enums/positions'
import { InputSize } from '@/models/enums/formFields'

vi.mock('~/composables/useFormValidationMode', () => ({
    useInjectedValidationMode: () => ref('blur'),
}))

const factory = (props: Record<string, any> = {}) =>
    mount(ColorPickerField, {
        props: { id: 'color', modelValue: '#ff0000', ...props },
        attachTo: document.body,
    })

const pickerExists = (wrapper: ReturnType<typeof factory>) => wrapper.findComponent({ name: 'ColorPicker' }).exists()

const swatchButton = (wrapper: ReturnType<typeof factory>) => wrapper.find('[data-testid="color-picker-field-swatch"]')

describe('ColorPickerField.vue', () => {
    describe('field', () => {
        it('renders the label linked to the input and the optional text', () => {
            const wrapper = factory({ label: 'Brand color' })

            expect(wrapper.find('label').attributes('for')).toBe('color')
            expect(wrapper.find('label').text()).toContain('(optional)')
            expect(factory({ label: 'Brand color', required: true }).find('label').text()).toBe('Brand color')
        })

        it('uses the aria-label when there is no label', () => {
            expect(factory({ ariaLabel: 'Pick a color' }).find('input').attributes('aria-label')).toBe('Pick a color')
        })

        it('shows help text and the error', () => {
            expect(factory({ helpText: 'Hint' }).find('p.text-xs').text()).toBe('Hint')
            expect(factory({ error: 'Required field' }).find('p.text-xs').text()).toBe('Required field')
            expect(factory({ error: 'Nope' }).find('div.border').classes()).toContain('border-border-error')
        })

        it('renders the help text before the field when helpTextPosition is top', () => {
            const wrapper = factory({ label: 'Color', helpText: 'Hint', helpTextPosition: Position.TOP })
            const children = Array.from(wrapper.element.children as HTMLCollection)

            expect(children.findIndex((el) => el.classList.contains('text-xs'))).toBeLessThan(
                children.findIndex((el) => el.classList.contains('relative')),
            )
        })

        it('uses the DS config placeholder', () => {
            expect(factory({ modelValue: '' }).find('input').attributes('placeholder')).toBe('Select a color')
        })

        it('shows the value and paints the swatch with it', () => {
            const wrapper = factory({ modelValue: '#0000ff' })

            expect(wrapper.find('input').element.value).toBe('#0000ff')
            expect(swatchButton(wrapper).find('span').attributes('style')).toContain('rgb(0 0 255 / 1)')
        })

        it('leaves the swatch transparent without a color', () => {
            expect(
                swatchButton(factory({ modelValue: '' }))
                    .find('span')
                    .attributes('style'),
            ).toContain('transparent')
        })

        it.each([
            [InputSize.MD, 'h-[36px]'],
            [InputSize.LG, 'h-[44px]'],
        ])('applies the %s size', (size, expected) => {
            expect(factory({ size }).find('div.border').classes()).toContain(expected)
        })

        it('grows on small screens with responsiveSize', () => {
            expect(factory({ responsiveSize: true }).find('div.border').classes()).toContain('h-[44px]')
        })

        it('is transparent on demand', () => {
            expect(factory().find('div.border').classes()).toContain('bg-background-field')
            expect(factory({ transparent: true }).find('div.border').classes()).not.toContain('bg-background-field')
        })

        it('supports the glow props', () => {
            const wrapper = factory({
                glowColorMode: GlowColorMode.BOTH,
                glowTrigger: GlowTrigger.ALWAYS,
                glowType: GlowType.OUTER,
            })

            expect(wrapper.find('div.border').classes().join(' ')).toContain('glow')
        })
    })

    describe('panel', () => {
        it('is closed until the swatch is clicked', async () => {
            const wrapper = factory()
            expect(pickerExists(wrapper)).toBe(false)

            await swatchButton(wrapper).trigger('click')

            expect(pickerExists(wrapper)).toBe(true)
            expect(swatchButton(wrapper).attributes('aria-expanded')).toBe('true')
        })

        it('closes when the swatch is clicked again and on Escape', async () => {
            const wrapper = factory()

            await swatchButton(wrapper).trigger('click')
            await swatchButton(wrapper).trigger('click')
            expect(pickerExists(wrapper)).toBe(false)

            await swatchButton(wrapper).trigger('click')
            await wrapper.find('input').trigger('keydown', { key: 'Escape' })
            expect(pickerExists(wrapper)).toBe(false)
        })

        it('opens with the arrow down key', async () => {
            const wrapper = factory()

            await wrapper.find('input').trigger('keydown', { key: 'ArrowDown' })

            expect(pickerExists(wrapper)).toBe(true)
        })

        it('closes on a click outside', async () => {
            const wrapper = factory()
            await swatchButton(wrapper).trigger('click')

            // The click that opens and the one outside are in different ticks, as they are for a user
            await new Promise((resolve) => setTimeout(resolve, 0))
            document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }))
            await nextTick()

            expect(pickerExists(wrapper)).toBe(false)
        })

        it('opens above by default', async () => {
            const wrapper = factory({ autoFlip: false })
            await swatchButton(wrapper).trigger('click')

            expect(wrapper.find('div.absolute').classes()).toContain('bottom-full')
        })

        it('opens below with pickerPosition bottom', async () => {
            const wrapper = factory({ pickerPosition: Position.BOTTOM, autoFlip: false })
            await swatchButton(wrapper).trigger('click')

            expect(wrapper.find('div.absolute').classes()).toContain('top-full')
        })

        it.each([{ disabled: true }, { readonly: true }])('does not open with %o', async (props) => {
            const wrapper = factory(props)

            await swatchButton(wrapper).trigger('click')

            expect(pickerExists(wrapper)).toBe(false)
        })

        it('passes the picker props down and forwards its updates', async () => {
            const wrapper = factory({ hasAlpha: true, swatches: ['#00ff00'] })
            await swatchButton(wrapper).trigger('click')

            const picker = wrapper.findComponent({ name: 'ColorPicker' })
            expect(picker.props('hasAlpha')).toBe(true)
            expect(picker.props('swatches')).toEqual(['#00ff00'])

            await wrapper.find('[data-testid="color-picker-swatch"]').trigger('click')
            expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual(['#00ff00'])

            wrapper.findComponent({ name: 'SelectField' }).vm.$emit('update:modelValue', 'rgb')
            await nextTick()
            expect(wrapper.emitted('update:format')!.at(-1)).toEqual(['rgb'])
        })

        it('renders only the picker in the inline variant', () => {
            const wrapper = factory({ variant: PickerVariant.INLINE, label: 'Color' })

            expect(pickerExists(wrapper)).toBe(true)
            expect(wrapper.find('input[type="text"][id="color"]').exists()).toBe(false)
            expect(wrapper.find('label[for="color"]').exists()).toBe(false)
            expect(wrapper.find('span.font-semibold').text()).toContain('Color')
        })

        it('removes the box of the inline picker with isBoxed false', () => {
            const wrapper = factory({ variant: PickerVariant.INLINE, isBoxed: false })

            expect(wrapper.findComponent({ name: 'ColorPicker' }).props('isBoxed')).toBe(false)
        })
    })

    describe('add swatch', () => {
        it('passes hasAddSwatch down and forwards update:swatches', async () => {
            const wrapper = factory({ hasAddSwatch: true, swatches: ['#00ff00'] })
            await swatchButton(wrapper).trigger('click')

            await wrapper.find('[data-testid="color-picker-add-swatch"]').trigger('click')

            expect(wrapper.findComponent({ name: 'ColorPicker' }).props('hasAddSwatch')).toBe(true)
            expect(wrapper.findComponent({ name: 'ColorPicker' }).props('maxSwatches')).toBe(8)
            expect(wrapper.emitted('update:swatches')![0]).toEqual([['#00ff00', '#ff0000']])
        })
    })

    describe('typing', () => {
        it('commits a color typed in the input on blur', async () => {
            const wrapper = factory()
            const input = wrapper.find('input')

            await input.trigger('focus')
            await input.setValue('#0f0')
            await input.trigger('blur')

            expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual(['#00ff00'])
        })

        it('commits on Enter and writes the value in the format', async () => {
            const wrapper = factory({ format: ColorPickerFormat.RGB, modelValue: '' })
            const input = wrapper.find('input')

            await input.trigger('focus')
            await input.setValue('#0000ff')
            await input.trigger('keydown', { key: 'Enter' })

            expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual(['rgb(0, 0, 255)'])
        })

        it('drops the alpha without hasAlpha and keeps it with it', async () => {
            const plain = factory({ modelValue: '' })
            await plain.find('input').trigger('focus')
            await plain.find('input').setValue('#ff000080')
            await plain.find('input').trigger('blur')
            expect(plain.emitted('update:modelValue')!.at(-1)).toEqual(['#ff0000'])

            const alpha = factory({ modelValue: '', hasAlpha: true })
            await alpha.find('input').trigger('focus')
            await alpha.find('input').setValue('#ff000080')
            await alpha.find('input').trigger('blur')
            expect(alpha.emitted('update:modelValue')!.at(-1)).toEqual(['#ff000080'])
        })

        it('ignores what is not a color and goes back to the value', async () => {
            const wrapper = factory()
            const input = wrapper.find('input')

            await input.trigger('focus')
            await input.setValue('nope')
            await input.trigger('blur')

            expect(wrapper.emitted('update:modelValue')).toBeUndefined()
            expect(input.element.value).toBe('#ff0000')
        })

        it('empties the value when the text is cleared', async () => {
            const wrapper = factory()
            const input = wrapper.find('input')

            await input.trigger('focus')
            await input.setValue('')
            await input.trigger('blur')

            expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([''])
        })
    })

    describe('clear', () => {
        it('clears the value', async () => {
            const wrapper = factory()

            await wrapper.find('button[aria-label="Clear selection"]').trigger('click')

            expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([''])
        })

        it('hides the clear button without a value, when not clearable, disabled or readonly', () => {
            expect(factory({ modelValue: '' }).find('button[aria-label="Clear selection"]').exists()).toBe(false)
            expect(factory({ clearable: false }).find('button[aria-label="Clear selection"]').exists()).toBe(false)
            expect(factory({ disabled: true }).find('button[aria-label="Clear selection"]').exists()).toBe(false)
            expect(factory({ readonly: true }).find('button[aria-label="Clear selection"]').exists()).toBe(false)
        })
    })

    describe('validation', () => {
        it('runs the validator when the picker closes and the field is required', async () => {
            const validator = vi.fn(() => 'Pick one')
            const wrapper = factory({ required: true, validator })

            await swatchButton(wrapper).trigger('click')
            await swatchButton(wrapper).trigger('click')

            expect(validator).toHaveBeenCalledWith('#ff0000')
            expect(wrapper.emitted('update:error')!.at(-1)).toEqual(['Pick one'])
        })

        it('does not validate an optional field', async () => {
            const validator = vi.fn(() => 'Pick one')
            const wrapper = factory({ validator })

            await swatchButton(wrapper).trigger('click')
            await swatchButton(wrapper).trigger('click')

            expect(validator).not.toHaveBeenCalled()
        })

        it('validates again when the value changes', async () => {
            const validator = vi.fn(() => null)
            const wrapper = factory({ required: true, validator })

            await wrapper.setProps({ modelValue: '#00ff00' })

            expect(validator).toHaveBeenCalledWith('#00ff00')
        })
    })
})
