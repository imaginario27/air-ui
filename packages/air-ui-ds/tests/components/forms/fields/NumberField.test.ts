import { mount } from '@vue/test-utils'
import NumberField from '~/components/forms/fields/NumberField.vue'
import { FormValidationMode } from '~/models/enums/formValidations'
import { Position } from '@/models/enums/positions'
import { InputSize } from '@/models/enums/formFields'

vi.mock('~/composables/useFormValidationMode', () => ({
    useInjectedValidationMode: () => ref(FormValidationMode.BLUR),
}))

const factory = (props: Record<string, unknown> = {}) => {
    return mount(NumberField, {
        props: {
            id: 'number-field-id',
            ...props,
        },
    })
}

const buttons = (wrapper: ReturnType<typeof factory>) => {
    const [decrement, increment] = wrapper.findAll('button')

    return { decrement: decrement!, increment: increment! }
}

const lastEmitted = (wrapper: ReturnType<typeof factory>) => wrapper.emitted('update:modelValue')?.at(-1)

describe('NumberField.vue', () => {
    it('renders a spinbutton input with the label', () => {
        const wrapper = factory({ label: 'Quantity' })

        expect(wrapper.find('label').text()).toContain('Quantity')
        expect(wrapper.find('input').attributes('role')).toBe('spinbutton')
        expect(wrapper.find('input').attributes('id')).toBe('number-field-id')
    })

    it('uses ariaLabel only when there is no label', () => {
        expect(factory({ ariaLabel: 'Amount' }).find('input').attributes('aria-label')).toBe('Amount')
        expect(
            factory({ label: 'Quantity', ariaLabel: 'Amount' }).find('input').attributes('aria-label'),
        ).toBeUndefined()
    })

    it('shows the model value formatted with the locale', () => {
        expect(factory({ modelValue: 1234.5, locale: 'en-GB' }).find('input').element.value).toBe('1,234.5')
        expect(factory({ modelValue: 1234.5, locale: 'de-DE' }).find('input').element.value).toBe('1.234,5')
    })

    it('applies formatOptions', () => {
        const wrapper = factory({
            modelValue: 12,
            formatOptions: { style: 'currency', currency: 'EUR' },
            locale: 'en-GB',
        })

        expect(wrapper.find('input').element.value).toBe('€12.00')
    })

    it('keeps a formatted value untouched when the user leaves the field without typing', async () => {
        const wrapper = factory({
            modelValue: 12,
            formatOptions: { style: 'currency', currency: 'EUR' },
        })
        const input = wrapper.find('input')

        await input.trigger('focus')
        await input.trigger('blur')

        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
        expect(input.element.value).toBe('€12.00')
    })

    it('reads a typed number when the field has a currency format', async () => {
        const wrapper = factory({
            modelValue: 12,
            formatOptions: { style: 'currency', currency: 'EUR' },
        })
        const input = wrapper.find('input')

        await input.setValue('7.5')
        await input.trigger('blur')

        expect(lastEmitted(wrapper)).toEqual([7.5])
        expect(input.element.value).toBe('€7.50')
    })

    it('shows an empty input when the value is null', () => {
        expect(factory({ modelValue: null }).find('input').element.value).toBe('')
    })

    it('exposes the value and limits to assistive technology', () => {
        const input = factory({ modelValue: 5, min: 1, max: 10 }).find('input')

        expect(input.attributes('aria-valuenow')).toBe('5')
        expect(input.attributes('aria-valuemin')).toBe('1')
        expect(input.attributes('aria-valuemax')).toBe('10')
    })

    describe('step buttons', () => {
        it('increments and decrements by step', async () => {
            const wrapper = factory({ modelValue: 5, step: 5 })
            const { decrement, increment } = buttons(wrapper)

            await increment.trigger('click')
            expect(lastEmitted(wrapper)).toEqual([10])

            await wrapper.setProps({ modelValue: 10 })
            await decrement.trigger('click')
            expect(lastEmitted(wrapper)).toEqual([5])
        })

        it('avoids floating point noise', async () => {
            const wrapper = factory({ modelValue: 0.1, step: 0.2 })

            await buttons(wrapper).increment.trigger('click')

            expect(lastEmitted(wrapper)).toEqual([0.3])
        })

        it('starts from zero when the field is empty', async () => {
            const wrapper = factory({ modelValue: null })

            await buttons(wrapper).increment.trigger('click')

            expect(lastEmitted(wrapper)).toEqual([1])
        })

        it('clamps the result to min and max', async () => {
            const wrapper = factory({ modelValue: null, min: 5 })

            await buttons(wrapper).decrement.trigger('click')

            expect(lastEmitted(wrapper)).toEqual([5])
        })

        it('disables the buttons at the limits', () => {
            const atMin = buttons(factory({ modelValue: 1, min: 1, max: 10 }))
            const atMax = buttons(factory({ modelValue: 10, min: 1, max: 10 }))

            expect(atMin.decrement.attributes('disabled')).toBeDefined()
            expect(atMin.increment.attributes('disabled')).toBeUndefined()
            expect(atMax.increment.attributes('disabled')).toBeDefined()
            expect(atMax.decrement.attributes('disabled')).toBeUndefined()
        })

        it.each([['disabled'], ['readonly']])('disables the buttons when %s', (prop) => {
            const { decrement, increment } = buttons(factory({ modelValue: 5, [prop]: true }))

            expect(decrement.attributes('disabled')).toBeDefined()
            expect(increment.attributes('disabled')).toBeDefined()
        })

        it('uses the default aria labels and allows overriding them', () => {
            const defaults = buttons(factory())
            const custom = buttons(factory({ incrementAriaLabel: 'Más', decrementAriaLabel: 'Menos' }))

            expect(defaults.increment.attributes('aria-label')).toBe('Increase value')
            expect(defaults.decrement.attributes('aria-label')).toBe('Decrease value')
            expect(custom.increment.attributes('aria-label')).toBe('Más')
            expect(custom.decrement.attributes('aria-label')).toBe('Menos')
        })
    })

    describe('keyboard', () => {
        it('steps with ArrowUp and ArrowDown', async () => {
            const wrapper = factory({ modelValue: 5 })
            const input = wrapper.find('input')

            await input.trigger('keydown', { key: 'ArrowUp' })
            expect(lastEmitted(wrapper)).toEqual([6])

            await wrapper.setProps({ modelValue: 6 })
            await input.trigger('keydown', { key: 'ArrowDown' })
            expect(lastEmitted(wrapper)).toEqual([5])
        })

        it('commits the typed value on Enter', async () => {
            const wrapper = factory({ modelValue: 1 })
            const input = wrapper.find('input')

            await input.setValue('42')
            await input.trigger('keydown', { key: 'Enter' })

            expect(lastEmitted(wrapper)).toEqual([42])
        })
    })

    describe('typing', () => {
        it('does not emit while typing, only on blur', async () => {
            const wrapper = factory({ modelValue: 1 })
            const input = wrapper.find('input')

            await input.setValue('25')
            expect(wrapper.emitted('update:modelValue')).toBeFalsy()

            await input.trigger('blur')
            expect(lastEmitted(wrapper)).toEqual([25])
        })

        it('removes characters that are not part of a number', async () => {
            const input = factory({ modelValue: null }).find('input')

            await input.setValue('1a2b')

            expect(input.element.value).toBe('12')
        })

        it('clamps the typed value to min and max on blur', async () => {
            const wrapper = factory({ modelValue: 5, min: 0, max: 10 })
            const input = wrapper.find('input')

            await input.setValue('99')
            await input.trigger('blur')

            expect(lastEmitted(wrapper)).toEqual([10])
            expect(input.element.value).toBe('10')
        })

        it('parses the decimal separator of the locale', async () => {
            const wrapper = factory({ modelValue: null, locale: 'de-DE' })
            const input = wrapper.find('input')

            await input.setValue('1.234,5')
            await input.trigger('blur')

            expect(lastEmitted(wrapper)).toEqual([1234.5])
        })

        it('emits null when the field is cleared', async () => {
            const wrapper = factory({ modelValue: 5 })
            const input = wrapper.find('input')

            await input.setValue('')
            await input.trigger('blur')

            expect(lastEmitted(wrapper)).toEqual([null])
        })

        it('formats the value again on blur', async () => {
            const wrapper = factory({ modelValue: null })
            const input = wrapper.find('input')

            await input.setValue('1234.5')
            await input.trigger('blur')

            expect(input.element.value).toBe('1,234.5')
        })

        it('ignores typing when disabled', async () => {
            const wrapper = factory({ modelValue: 5, disabled: true })
            const input = wrapper.find('input')

            await input.setValue('9')
            await input.trigger('blur')

            expect(wrapper.emitted('update:modelValue')).toBeFalsy()
        })
    })

    it('updates the displayed value when the model changes', async () => {
        const wrapper = factory({ modelValue: 1 })

        await wrapper.setProps({ modelValue: 7 })

        expect(wrapper.find('input').element.value).toBe('7')
    })

    describe('validation', () => {
        it('runs the validator on blur when required', async () => {
            const validator = vi.fn(() => 'Too low')
            const wrapper = factory({ modelValue: 1, required: true, validator })

            await wrapper.find('input').trigger('blur')

            expect(wrapper.emitted('update:error')?.at(-1)).toEqual(['Too low'])
        })

        it('shows the error message and style', () => {
            const wrapper = factory({ error: 'Required field', helpText: 'Help' })

            expect(wrapper.text()).toContain('Required field')
            expect(wrapper.find('input').element.parentElement!.classList).toContain('border-border-error')
        })
    })

    describe('layout', () => {
        const container = (props: Record<string, unknown> = {}) => factory(props).find('input').element.parentElement!

        it('keeps a single size on every screen when responsiveSize is not set', () => {
            expect(container().classList).toContain('h-[36px]')
            expect(container().classList).not.toContain('lg:h-[36px]')
        })

        it('uses LG on mobile and MD from lg up when responsiveSize is true', () => {
            const classes = container({ responsiveSize: true }).classList

            expect(classes).toContain('h-[44px]')
            expect(classes).toContain('lg:h-[36px]')
        })

        it('keeps a fixed height when size is LG', () => {
            const classes = container({ size: InputSize.LG, responsiveSize: true }).classList

            expect(classes).toContain('h-[44px]')
            expect(classes).not.toContain('lg:h-[36px]')
        })

        it('renders the help text in the requested position', () => {
            const top = factory({ helpText: 'Hint', helpTextPosition: Position.TOP })
            const bottom = factory({ helpText: 'Hint', helpTextPosition: Position.BOTTOM })

            expect(top.element.firstElementChild!.textContent).toContain('Hint')
            expect(bottom.element.lastElementChild!.textContent).toContain('Hint')
        })

        it('removes the field background when transparent', () => {
            expect(container({ transparent: true }).classList).not.toContain('bg-background-field')
            expect(container().classList).toContain('bg-background-field')
        })
    })
})
