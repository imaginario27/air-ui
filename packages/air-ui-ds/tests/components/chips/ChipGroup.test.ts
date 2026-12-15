import { mount } from '@vue/test-utils'
import ChipGroup from '@/components/chips/ChipGroup.vue'
import Chip from '@/components/chips/Chip.vue'
import { ChipActiveStyle, ChipSize } from '@/models/enums/chips'
import type { ChipGroupItem } from '@/models/types/chips'

const items: ChipGroupItem[] = [
    { value: 'design', text: 'Design', icon: 'mdi:palette-outline' },
    { value: 'frontend', text: 'Frontend' },
    { value: 'backend', text: 'Backend', disabled: true },
]

const factory = (props = {}) => mount(ChipGroup, { props: { items, ...props } })

const chips = (wrapper: ReturnType<typeof factory>) => wrapper.findAllComponents(Chip)
const lastEmitted = (wrapper: ReturnType<typeof factory>) => wrapper.emitted('update:modelValue')?.at(-1)

describe('ChipGroup.vue', () => {
    it('renders a chip per item inside a labelled group', () => {
        const wrapper = factory({ ariaLabel: 'Filters' })

        expect(wrapper.attributes('role')).toBe('group')
        expect(wrapper.attributes('aria-label')).toBe('Filters')
        expect(chips(wrapper).map((chip) => chip.props('text'))).toEqual(['Design', 'Frontend', 'Backend'])
        expect(chips(wrapper)[0]!.props('icon')).toBe('mdi:palette-outline')
    })

    it('renders nothing when there are no items', () => {
        expect(chips(factory({ items: [] }))).toHaveLength(0)
    })

    it('forwards size, activeStyle and removable to every chip', () => {
        const wrapper = factory({ size: ChipSize.LG, activeStyle: ChipActiveStyle.NEUTRAL_FILLED, removable: true })

        chips(wrapper).forEach((chip) => {
            expect(chip.props('size')).toBe(ChipSize.LG)
            expect(chip.props('activeStyle')).toBe(ChipActiveStyle.NEUTRAL_FILLED)
            expect(chip.props('removable')).toBe(true)
        })
    })

    describe('disabled', () => {
        it('disables only the items marked as disabled', () => {
            expect(chips(factory()).map((chip) => chip.props('disabled'))).toEqual([false, false, true])
        })

        it('disables every chip when the group is disabled', () => {
            chips(factory({ disabled: true })).forEach((chip) => expect(chip.props('disabled')).toBe(true))
        })
    })

    describe('single selection', () => {
        it('marks the chip matching the model value', () => {
            const wrapper = factory({ modelValue: 'frontend' })

            expect(chips(wrapper).map((chip) => chip.props('modelValue'))).toEqual([false, true, false])
        })

        it('has no selection when the model is null', () => {
            chips(factory({ modelValue: null })).forEach((chip) => expect(chip.props('modelValue')).toBe(false))
        })

        it('emits the value of the clicked chip', async () => {
            const wrapper = factory({ modelValue: 'design' })

            await wrapper.findAll('button')[1]!.trigger('click')

            expect(lastEmitted(wrapper)).toEqual(['frontend'])
        })

        it('emits null when the selected chip is clicked again', async () => {
            const wrapper = factory({ modelValue: 'design' })

            await wrapper.findAll('button')[0]!.trigger('click')

            expect(lastEmitted(wrapper)).toEqual([null])
        })

        it('supports numeric values', async () => {
            const wrapper = factory({
                items: [
                    { value: 1, text: 'One' },
                    { value: 2, text: 'Two' },
                ],
                modelValue: 2,
            })

            expect(chips(wrapper).map((chip) => chip.props('modelValue'))).toEqual([false, true])

            await wrapper.findAll('button')[0]!.trigger('click')
            expect(lastEmitted(wrapper)).toEqual([1])
        })
    })

    describe('multiple selection', () => {
        it('marks every chip included in the model value', () => {
            const wrapper = factory({ multiple: true, modelValue: ['design', 'backend'] })

            expect(chips(wrapper).map((chip) => chip.props('modelValue'))).toEqual([true, false, true])
        })

        it('treats a missing model as an empty selection', () => {
            chips(factory({ multiple: true })).forEach((chip) => expect(chip.props('modelValue')).toBe(false))
        })

        it('adds a value to the selection', async () => {
            const wrapper = factory({ multiple: true, modelValue: ['design'] })

            await wrapper.findAll('button')[1]!.trigger('click')

            expect(lastEmitted(wrapper)).toEqual([['design', 'frontend']])
        })

        it('removes a value from the selection', async () => {
            const wrapper = factory({ multiple: true, modelValue: ['design', 'frontend'] })

            await wrapper.findAll('button')[0]!.trigger('click')

            expect(lastEmitted(wrapper)).toEqual([['frontend']])
        })

        it('does not change the model it received', async () => {
            const model = ['design']
            const wrapper = factory({ multiple: true, modelValue: model })

            await wrapper.findAll('button')[1]!.trigger('click')

            expect(model).toEqual(['design'])
        })
    })

    it('emits remove with the item of the chip that was removed', async () => {
        const wrapper = factory({ removable: true })

        // Buttons come in pairs per chip: toggle, then remove
        await wrapper.findAll('button')[3]!.trigger('click')

        expect(wrapper.emitted('remove')?.[0]).toEqual([items[1]])
        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    })
})
