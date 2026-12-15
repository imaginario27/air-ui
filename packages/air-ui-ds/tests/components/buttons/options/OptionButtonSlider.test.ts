import { mount } from '@vue/test-utils'
import OptionButtonSlider from '~/components/buttons/options/OptionButtonSlider.vue'

const buttons = [
    { text: 'One', value: 'a' },
    { text: 'Two', value: 'b' },
    { text: 'Three', value: 'c' },
]

const factory = (props = {}) => mount(OptionButtonSlider, { props: { buttons, modelValue: 'a', ...props } })

describe('OptionButtonSlider', () => {
    it('renders one button per option', () => {
        expect(factory().findAll('button')).toHaveLength(3)
    })

    it('prepends an "All" button when requested', () => {
        const wrapper = factory({ hasAllButton: true, allButtonText: 'Everything' })
        const texts = wrapper.findAll('button').map((b) => b.text())
        expect(texts).toHaveLength(4)
        expect(texts[0]).toContain('Everything')
    })

    it('emits the value in single mode', async () => {
        const wrapper = factory()
        await wrapper.findAll('button')[1]!.trigger('click')
        expect(wrapper.emitted('update:modelValue')).toEqual([['b']])
    })

    it('runs the button action on click', async () => {
        const action = vi.fn()
        const wrapper = factory({ buttons: [{ text: 'One', value: 'a', action }] })
        await wrapper.get('button').trigger('click')
        expect(action).toHaveBeenCalledOnce()
    })

    describe('multiple mode', () => {
        it('adds a value to the selection', async () => {
            const wrapper = factory({ isMultiple: true, modelValue: ['a'] })
            await wrapper.findAll('button')[1]!.trigger('click')
            expect(wrapper.emitted('update:modelValue')).toEqual([[['a', 'b']]])
        })

        it('removes a value already selected', async () => {
            const wrapper = factory({ isMultiple: true, modelValue: ['a', 'b'] })
            await wrapper.findAll('button')[0]!.trigger('click')
            expect(wrapper.emitted('update:modelValue')).toEqual([[['b']]])
        })

        it('"All" selects every value when not all are selected', async () => {
            const wrapper = factory({ isMultiple: true, hasAllButton: true, modelValue: ['a'] })
            await wrapper.findAll('button')[0]!.trigger('click')
            expect(wrapper.emitted('update:modelValue')).toEqual([[['a', 'b', 'c']]])
        })

        it('"All" clears the selection when everything is selected', async () => {
            const wrapper = factory({ isMultiple: true, hasAllButton: true, modelValue: ['a', 'b', 'c'] })
            await wrapper.findAll('button')[0]!.trigger('click')
            expect(wrapper.emitted('update:modelValue')).toEqual([[[]]])
        })
    })
})
