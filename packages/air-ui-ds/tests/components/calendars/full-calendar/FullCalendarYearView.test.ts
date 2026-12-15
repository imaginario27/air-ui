import { mount } from '@vue/test-utils'
import FullCalendarYearView from '~/components/calendars/full-calendar/FullCalendarYearView.vue'

const factory = (props = {}) => mount(FullCalendarYearView, { props: { year: 2025, ...props } })

describe('FullCalendarYearView', () => {
    it('renders 12 months of 42 day cells each', () => {
        const wrapper = factory()
        const months = wrapper.findAll('[data-test="full-calendar-year"] > div')
        expect(months).toHaveLength(12)
        expect(months[0]!.findAll('button[aria-label]')).toHaveLength(42)
    })

    it('labels months with the locale', () => {
        const wrapper = factory({ locale: 'es' })
        const labels = wrapper.findAll('[data-test="full-calendar-year"] > div > button').map((b) => b.text())
        expect(labels[0]).toBe('enero')
        expect(labels[11]).toBe('diciembre')
    })

    it('starts the week on firstDayOfWeek', () => {
        const narrow = (first: number) =>
            factory({ firstDayOfWeek: first })
                .findAll('span[abbr]')
                .slice(0, 7)
                .map((s) => s.attributes('abbr'))
        expect(narrow(0)[0]).toBe('Sunday')
        expect(narrow(1)[0]).toBe('Monday')
    })

    it('emits month-click with the month index', async () => {
        const wrapper = factory()
        await wrapper.findAll('[data-test="full-calendar-year"] > div > button')[2]!.trigger('click')
        expect(wrapper.emitted('month-click')).toEqual([[2]])
    })

    it('emits day-click with the ISO date', async () => {
        const wrapper = factory()
        // January 2025 starts on a Wednesday: 3 leading days from December, so the 1st is cell index 3
        await wrapper
            .findAll('[data-test="full-calendar-year"] > div')[0]!
            .findAll('button[aria-label]')[3]!
            .trigger('click')
        expect(wrapper.emitted('day-click')).toEqual([['2025-01-01']])
    })

    it('marks the selected date as pressed', () => {
        const wrapper = factory({ selectedDate: '2025-01-15' })
        const pressed = wrapper.findAll('button[aria-pressed="true"]')
        expect(pressed.length).toBeGreaterThanOrEqual(1)
        expect(pressed[0]!.text()).toBe('15')
    })

    it('disables every button when disabled', () => {
        const buttons = factory({ disabled: true }).findAll('button')
        expect(buttons.every((b) => b.attributes('disabled') !== undefined)).toBe(true)
    })
})
