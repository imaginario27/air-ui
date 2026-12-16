import { mount } from '@vue/test-utils'
import ColorPickerSlider from '@/components/color-pickers/ColorPickerSlider.vue'

const factory = (props: Record<string, any> = {}) =>
    mount(ColorPickerSlider, { props: { modelValue: 50, ariaLabel: 'Hue', ...props } })

const thumb = (wrapper: ReturnType<typeof factory>) => wrapper.find('[role="slider"]')

describe('ColorPickerSlider.vue', () => {
    it('exposes the slider semantics', () => {
        const attrs = thumb(factory({ max: 360, modelValue: 90 })).attributes()

        expect(attrs['aria-label']).toBe('Hue')
        expect(attrs['aria-valuemin']).toBe('0')
        expect(attrs['aria-valuemax']).toBe('360')
        expect(attrs['aria-valuenow']).toBe('90')
    })

    it('places the thumb at the percentage of the value', () => {
        expect(thumb(factory({ max: 200, modelValue: 50 })).attributes('style')).toContain('left: 25%')
    })

    it('clamps a value out of range', () => {
        expect(thumb(factory({ modelValue: 500 })).attributes('aria-valuenow')).toBe('100')
        expect(thumb(factory({ modelValue: -5 })).attributes('aria-valuenow')).toBe('0')
    })

    it.each([
        ['ArrowRight', 51],
        ['ArrowUp', 51],
        ['ArrowLeft', 49],
        ['ArrowDown', 49],
        ['PageUp', 60],
        ['PageDown', 40],
        ['Home', 0],
        ['End', 100],
    ])('%s moves the value to %i', async (key, expected) => {
        const wrapper = factory()

        await thumb(wrapper).trigger('keydown', { key })

        expect(wrapper.emitted('update:modelValue')![0]).toEqual([expected])
        expect(wrapper.emitted('change-end')![0]).toEqual([expected])
    })

    it('ignores other keys', async () => {
        const wrapper = factory()

        await thumb(wrapper).trigger('keydown', { key: 'a' })

        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('picks the value where the track is pressed', async () => {
        const wrapper = factory({ max: 100 })
        wrapper.element.getBoundingClientRect = () => ({ left: 0, width: 200 }) as DOMRect

        await wrapper.trigger('pointerdown', { clientX: 150 })

        expect(wrapper.emitted('update:modelValue')![0]).toEqual([75])
    })

    it.each([{ disabled: true }, { readonly: true }])('does not emit when %o', async (props) => {
        const wrapper = factory(props)
        wrapper.element.getBoundingClientRect = () => ({ left: 0, width: 200 }) as DOMRect

        await thumb(wrapper).trigger('keydown', { key: 'ArrowRight' })
        await wrapper.trigger('pointerdown', { clientX: 150 })

        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('shows the checkerboard under a transparent track', () => {
        expect(factory({ hasTransparency: true }).classes().join(' ')).toContain('repeating-conic-gradient')
        expect(factory().classes().join(' ')).not.toContain('repeating-conic-gradient')
    })
})
