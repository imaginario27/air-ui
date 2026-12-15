import { mount } from '@vue/test-utils'
import Timeline from '@/components/timelines/Timeline.vue'
import VerticalStep from '@/components/steppers/vertical-stepper/VerticalStep.vue'
import { StepIndicatorSize, StepIndicatorType, StepStatus } from '@/models/enums/steppers'
import type { TimelineItem } from '@/models/types/timelines'

describe('Timeline.vue', () => {
    const items: TimelineItem[] = [
        { title: 'Project started', date: 'Jan 2024', description: 'Kick-off meeting', icon: 'mdi:flag' },
        { title: 'First release', date: 'Mar 2024', description: 'Version 1.0', icon: 'mdi:rocket-launch' },
        { title: 'Growth', date: 'Jun 2024', icon: 'mdi:chart-line', status: StepStatus.CURRENT },
    ]

    const factory = (props = {}, slots = {}) =>
        mount(Timeline, {
            props: { items, ...props },
            global: { components: { VerticalStep } },
            slots,
        })

    it('renders an ordered list with one item per entry', () => {
        const wrapper = factory()

        expect(wrapper.element.tagName).toBe('OL')
        expect(wrapper.findAll('li')).toHaveLength(items.length)
    })

    it('renders nothing when there are no items', () => {
        expect(factory({ items: [] }).findAll('li')).toHaveLength(0)
    })

    it('maps each item to a VerticalStep', () => {
        const steps = factory().findAllComponents(VerticalStep)

        expect(steps).toHaveLength(items.length)

        steps.forEach((step, index) => {
            const item = items[index]!

            expect(step.props('title')).toBe(item.title)
            expect(step.props('metaTitle')).toBe(item.date)
            expect(step.props('description')).toBe(item.description)
            expect(step.props('stepIcon')).toBe(item.icon)
            expect(step.props('stepType')).toBe(StepIndicatorType.ICON)
            expect(step.props('step')).toBe(index + 1)
            expect(step.props('isLast')).toBe(index === items.length - 1)
        })
    })

    it('uses StepStatus.NONE unless the item sets a status', () => {
        const steps = factory().findAllComponents(VerticalStep)

        expect(steps[0]!.props('stepStatus')).toBe(StepStatus.NONE)
        expect(steps[2]!.props('stepStatus')).toBe(StepStatus.CURRENT)
    })

    it.each(Object.values(StepIndicatorSize))('passes size %s to every step', (size) => {
        const steps = factory({ size }).findAllComponents(VerticalStep)

        steps.forEach((step) => expect(step.props('stepSize')).toBe(size))
    })

    it('uses the SM size by default', () => {
        expect(factory().findComponent(VerticalStep).props('stepSize')).toBe(StepIndicatorSize.SM)
    })

    it('forwards showLine and hasStepperGap', () => {
        const step = factory({ showLine: false, hasStepperGap: false }).findComponent(VerticalStep)

        expect(step.props('showLine')).toBe(false)
        expect(step.props('hasStepperGap')).toBe(false)
    })

    it('renders the item slot as content when the item has no description', () => {
        const wrapper = factory(
            {},
            {
                item: `<template #item="{ item, index }"><span data-test="slot">{{ index }}-{{ item.title }}</span></template>`,
            },
        )

        expect(wrapper.findAll('[data-test="slot"]').map((node) => node.text())).toEqual(['2-Growth'])
    })
})
