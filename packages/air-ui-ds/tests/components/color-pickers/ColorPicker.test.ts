import { mount } from '@vue/test-utils'
import ColorPicker from '@/components/color-pickers/ColorPicker.vue'
import { ColorPickerFormat } from '@/models/enums/colorPickers'

const factory = (props: Record<string, any> = {}) =>
    mount(ColorPicker, { props: { modelValue: '#ff0000', ...props }, attachTo: document.body })

const input = (wrapper: ReturnType<typeof factory>, key: string) =>
    wrapper.find<HTMLInputElement>(`input[id$="-${key}"]`)

const formatSelect = (wrapper: ReturnType<typeof factory>) => wrapper.findComponent({ name: 'SelectField' })

const areaThumb = (wrapper: ReturnType<typeof factory>) => wrapper.find('[data-testid="color-picker-area-thumb"]')

const lastEmitted = (wrapper: ReturnType<typeof factory>, event = 'update:modelValue') =>
    wrapper.emitted(event)!.at(-1)![0]

describe('ColorPicker.vue', () => {
    describe('rendering', () => {
        it('groups the controls with the aria label', () => {
            expect(factory({ ariaLabel: 'Brand color' }).find('[role="group"]').attributes('aria-label')).toBe(
                'Brand color',
            )
        })

        it('places the area thumb from the saturation and brightness of the value', () => {
            const style = areaThumb(factory({ modelValue: '#800000' })).attributes('style')

            expect(style).toContain('left: 100%')
            expect(style).toContain('top: 49.8')
        })

        it('shows the color in the preview', () => {
            expect(factory().find('[data-testid="color-picker-preview"]').attributes('style')).toContain(
                'rgb(255 0 0 / 1)',
            )
        })

        it('shows the hue slider and the opacity slider only with alpha', () => {
            expect(factory().findAll('[data-testid="color-picker-slider"]')).toHaveLength(1)
            expect(factory({ hasAlpha: true }).findAll('[data-testid="color-picker-slider"]')).toHaveLength(2)
        })

        it('is wider with alpha so the inputs of the channels keep their room', () => {
            expect(factory().find('[role="group"]').classes()).toContain('w-[320px]')
            expect(factory({ hasAlpha: true }).find('[role="group"]').classes()).toContain('w-[380px]')
        })

        it('keeps every input of the channels with alpha', () => {
            const wrapper = factory({
                hasAlpha: true,
                format: ColorPickerFormat.RGB,
                modelValue: 'rgba(10, 20, 30, 0.5)',
            })

            expect(['r', 'g', 'b', 'a'].map((key) => input(wrapper, key).element.value)).toEqual([
                '10',
                '20',
                '30',
                '50',
            ])
        })

        it('removes the border and padding when not boxed', () => {
            expect(factory().find('[role="group"]').classes()).toContain('border')
            expect(factory({ isBoxed: false }).find('[role="group"]').classes()).not.toContain('border')
        })

        it('hides the format select on demand', () => {
            expect(formatSelect(factory()).exists()).toBe(true)
            expect(formatSelect(factory({ hasFormatSelect: false })).exists()).toBe(false)
        })

        it('shows the eye dropper only when the browser supports it', async () => {
            expect(factory().find('[data-testid="color-picker-eye-dropper"]').exists()).toBe(false)

            ;(globalThis as any).EyeDropper = vi.fn()
            const wrapper = factory()
            await wrapper.vm.$nextTick()

            expect(wrapper.find('[data-testid="color-picker-eye-dropper"]').exists()).toBe(true)
            expect(factory({ hasEyeDropper: false }).find('[data-testid="color-picker-eye-dropper"]').exists()).toBe(
                false,
            )

            delete (globalThis as any).EyeDropper
        })

        it('uses the DS config texts', () => {
            expect(factory().find('[role="slider"]').attributes('aria-label')).toBe('Color area')
        })
    })

    describe('formats', () => {
        it('shows the hex input by default', () => {
            const wrapper = factory()

            expect(input(wrapper, 'hex').element.value).toBe('#ff0000')
            expect(input(wrapper, 'r').exists()).toBe(false)
        })

        it('shows the channels of rgb', () => {
            const wrapper = factory({ format: ColorPickerFormat.RGB, modelValue: 'rgb(10, 20, 30)' })

            expect(['r', 'g', 'b'].map((key) => input(wrapper, key).element.value)).toEqual(['10', '20', '30'])
            expect(input(wrapper, 'hex').exists()).toBe(false)
        })

        it('shows the channels of hsl', () => {
            const wrapper = factory({ format: ColorPickerFormat.HSL, modelValue: 'hsl(120, 100%, 50%)' })

            expect(['h', 's', 'l'].map((key) => input(wrapper, key).element.value)).toEqual(['120', '100', '50'])
        })

        it('changes the format from the select and rewrites the value', async () => {
            const wrapper = factory()

            formatSelect(wrapper).vm.$emit('update:modelValue', 'rgb')
            await wrapper.vm.$nextTick()

            expect(lastEmitted(wrapper, 'update:format')).toBe('rgb')
            expect(lastEmitted(wrapper)).toBe('rgb(255, 0, 0)')
            expect(input(wrapper, 'r').element.value).toBe('255')
        })

        it('follows the format prop', async () => {
            const wrapper = factory()

            await wrapper.setProps({ format: ColorPickerFormat.HSL })

            expect(input(wrapper, 's').exists()).toBe(true)
        })
    })

    describe('editing', () => {
        it('emits a valid hex typed in the input', async () => {
            const wrapper = factory()

            await input(wrapper, 'hex').setValue('#00ff00')

            expect(lastEmitted(wrapper)).toBe('#00ff00')
        })

        it('ignores text that is not a color and restores the input on blur', async () => {
            const wrapper = factory()

            await input(wrapper, 'hex').setValue('#zz')
            expect(wrapper.emitted('update:modelValue')).toBeUndefined()

            await input(wrapper, 'hex').trigger('focusout')
            expect(input(wrapper, 'hex').element.value).toBe('#ff0000')
        })

        it('emits the rgb value when a channel changes', async () => {
            const wrapper = factory({ format: ColorPickerFormat.RGB, modelValue: 'rgb(0, 0, 0)' })

            await input(wrapper, 'g').setValue('128')

            expect(lastEmitted(wrapper)).toBe('rgb(0, 128, 0)')
        })

        it('clamps a channel that is out of range', async () => {
            const wrapper = factory({ format: ColorPickerFormat.RGB, modelValue: 'rgb(0, 0, 0)' })

            await input(wrapper, 'r').setValue('999')

            expect(lastEmitted(wrapper)).toBe('rgb(255, 0, 0)')
        })

        it('emits the hsl value when a channel changes', async () => {
            const wrapper = factory({ format: ColorPickerFormat.HSL, modelValue: 'hsl(0, 100%, 50%)' })

            await input(wrapper, 'h').setValue('240')

            expect(lastEmitted(wrapper)).toBe('hsl(240, 100%, 50%)')
        })

        it('writes the opacity with alpha', async () => {
            const wrapper = factory({ hasAlpha: true })

            await input(wrapper, 'a').setValue('50')

            expect(lastEmitted(wrapper)).toBe('#ff000080')
        })

        it('ignores the alpha of the value without hasAlpha', () => {
            const wrapper = factory({ modelValue: '#ff000080' })

            expect(wrapper.find('[data-testid="color-picker-preview"]').attributes('style')).toContain(
                'rgb(255 0 0 / 1)',
            )
        })

        it('moves the area thumb with the arrow keys', async () => {
            const wrapper = factory({ modelValue: '#800000' })

            await areaThumb(wrapper).trigger('keydown', { key: 'ArrowLeft', shiftKey: true })

            expect(areaThumb(wrapper).attributes('aria-valuenow')).toBe('90')
            expect(lastEmitted(wrapper, 'change-end')).toBe('#800d0d')
        })

        it('picks from the area where it is pressed', async () => {
            const wrapper = factory({ modelValue: '#000000' })
            wrapper.find('[data-testid="color-picker-area"]').element.getBoundingClientRect = () =>
                ({ left: 0, top: 0, width: 100, height: 100 }) as DOMRect

            await wrapper.find('[data-testid="color-picker-area"]').trigger('pointerdown', { clientX: 100, clientY: 0 })

            expect(lastEmitted(wrapper)).toBe('#ff0000')
        })

        it('moves the hue with the slider and keeps it on a gray', async () => {
            const wrapper = factory({ modelValue: '#000000' })

            await wrapper.find('[data-testid="color-picker-slider-thumb"]').trigger('keydown', { key: 'End' })
            expect(lastEmitted(wrapper)).toBe('#000000')

            await wrapper.setProps({ modelValue: '#808080' })
            expect(wrapper.find('[data-testid="color-picker-slider-thumb"]').attributes('aria-valuenow')).toBe('360')
        })

        it('reads a new value from outside', async () => {
            const wrapper = factory()

            await wrapper.setProps({ modelValue: '#0000ff' })

            expect(input(wrapper, 'hex').element.value).toBe('#0000ff')
        })
    })

    describe('swatches', () => {
        const swatches = ['#ff0000', '#00ff00', 'nope', '#0000ff']

        it('renders a button per valid color', () => {
            expect(factory({ swatches }).findAll('[data-testid="color-picker-swatch"]')).toHaveLength(3)
        })

        it('marks the one that matches the value', () => {
            const pressed = factory({ swatches })
                .findAll('[data-testid="color-picker-swatch"]')
                .map((swatch) => swatch.attributes('aria-pressed'))

            expect(pressed).toEqual(['true', 'false', 'false'])
        })

        it('selects the color on click', async () => {
            const wrapper = factory({ swatches })

            await wrapper.findAll('[data-testid="color-picker-swatch"]')[1]!.trigger('click')

            expect(lastEmitted(wrapper)).toBe('#00ff00')
            expect(lastEmitted(wrapper, 'change-end')).toBe('#00ff00')
        })

        describe('add swatch', () => {
            const addButton = (wrapper: ReturnType<typeof factory>) =>
                wrapper.find('[data-testid="color-picker-add-swatch"]')

            it('is hidden unless hasAddSwatch is set', () => {
                expect(addButton(factory({ swatches })).exists()).toBe(false)
                expect(addButton(factory({ swatches, hasAddSwatch: true })).exists()).toBe(true)
            })

            it('shows the group even without swatches', () => {
                expect(addButton(factory({ hasAddSwatch: true })).exists()).toBe(true)
            })

            it('emits the swatches with the current color added, in the current format', async () => {
                const wrapper = factory({ hasAddSwatch: true, modelValue: '#123456', swatches })

                await addButton(wrapper).trigger('click')

                expect(wrapper.emitted('update:swatches')![0]).toEqual([[...swatches, '#123456']])

                await wrapper.setProps({ format: ColorPickerFormat.RGB })
                await addButton(wrapper).trigger('click')

                expect(wrapper.emitted('update:swatches')![1]).toEqual([[...swatches, 'rgb(18, 52, 86)']])
            })

            it('is disabled when the color is already a swatch, there is no color or the picker is not editable', async () => {
                expect(addButton(factory({ hasAddSwatch: true, swatches })).attributes('disabled')).toBeDefined()
                expect(addButton(factory({ hasAddSwatch: true, modelValue: '' })).attributes('disabled')).toBeDefined()
                expect(
                    addButton(factory({ hasAddSwatch: true, modelValue: '#123456', readonly: true })).attributes(
                        'disabled',
                    ),
                ).toBeDefined()
                expect(
                    addButton(factory({ hasAddSwatch: true, modelValue: '#123456', swatches })).attributes('disabled'),
                ).toBeUndefined()
            })

            it('is disabled once the swatches reach maxSwatches', async () => {
                const wrapper = factory({ hasAddSwatch: true, modelValue: '#123456', swatches, maxSwatches: 5 })
                expect(addButton(wrapper).attributes('disabled')).toBeUndefined()

                await wrapper.setProps({ maxSwatches: 4 })
                expect(addButton(wrapper).attributes('disabled')).toBeDefined()

                await addButton(wrapper).trigger('click')
                expect(wrapper.emitted('update:swatches')).toBeUndefined()
            })

            it('allows 8 swatches by default', () => {
                const swatchesOf = (length: number) =>
                    Array.from({ length }, (_, index) => `#${String(index).padStart(6, '0')}`)
                const disabledWith = (list: string[], props: Record<string, any> = {}) =>
                    addButton(
                        factory({ hasAddSwatch: true, modelValue: '#123456', swatches: list, ...props }),
                    ).attributes('disabled')

                expect(disabledWith(swatchesOf(7))).toBeUndefined()
                expect(disabledWith(swatchesOf(8))).toBeDefined()
            })

            it('has no limit with maxSwatches null', () => {
                const many = Array.from({ length: 50 }, (_, index) => `#${String(index).padStart(6, '0')}`)

                expect(
                    addButton(
                        factory({ hasAddSwatch: true, modelValue: '#123456', swatches: many, maxSwatches: null }),
                    ).attributes('disabled'),
                ).toBeUndefined()
            })

            it('does not emit when disabled', async () => {
                const wrapper = factory({ hasAddSwatch: true, swatches })

                await addButton(wrapper).trigger('click')

                expect(wrapper.emitted('update:swatches')).toBeUndefined()
            })
        })

        it('renders none without swatches', () => {
            expect(factory().find('[data-testid="color-picker-swatch"]').exists()).toBe(false)
        })
    })

    describe('disabled and readonly', () => {
        it.each([{ disabled: true }, { readonly: true }])('does not emit with %o', async (props) => {
            const wrapper = factory({ ...props, swatches: ['#00ff00'] })

            await areaThumb(wrapper).trigger('keydown', { key: 'ArrowRight' })
            await wrapper.find('[data-testid="color-picker-swatch"]').trigger('click')

            expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        })

        it('dims the picker when disabled', () => {
            expect(factory({ disabled: true }).find('[role="group"]').classes()).toContain('opacity-disabled')
        })
    })
})
