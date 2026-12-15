import { mount } from '@vue/test-utils'
import FullCalendarAgendaView from '~/components/calendars/full-calendar/FullCalendarAgendaView.vue'

const events = [
    { id: '1', title: 'Standup', start: '2025-03-03', time: '09:00', endTime: '09:15' },
    { id: '2', title: 'Offsite', start: '2025-03-05', end: '2025-03-06' },
]

const factory = (props = {}) => mount(FullCalendarAgendaView, { props: { from: '2025-03-01', events, ...props } })

describe('FullCalendarAgendaView', () => {
    it('shows the empty message when there are no events', () => {
        const wrapper = factory({ events: [] })
        expect(wrapper.text()).toContain('No events')
        expect(wrapper.findAll('[data-test="full-calendar-agenda-day"]')).toHaveLength(0)
    })

    it('shows the empty message when `from` is not a valid date', () => {
        expect(factory({ from: 'nope' }).text()).toContain('No events')
    })

    it('renders only the days that have events', () => {
        // Standup (1 day) + Offsite (spans 2 days)
        expect(factory().findAll('[data-test="full-calendar-agenda-day"]')).toHaveLength(3)
    })

    it('shows the time range or "All day"', () => {
        const text = factory().text()
        expect(text).toContain('09:00 – 09:15')
        expect(text).toContain('All day')
    })

    it('ignores events outside the range', () => {
        const wrapper = factory({ days: 2 })
        expect(wrapper.text()).not.toContain('Offsite')
    })

    it('emits event-click with the event', async () => {
        const wrapper = factory()
        await wrapper.get('button[aria-label="09:00 – 09:15 Standup"]').trigger('click')
        expect(wrapper.emitted('event-click')![0]![0]).toMatchObject({ id: '1' })
    })

    it('emits day-click with the ISO date', async () => {
        const wrapper = factory()
        await wrapper.get('[data-test="full-calendar-agenda-day"] button').trigger('click')
        expect(wrapper.emitted('day-click')).toEqual([['2025-03-03']])
    })

    it('disables the buttons when disabled', () => {
        expect(
            factory({ disabled: true })
                .findAll('button')
                .every((b) => b.attributes('disabled') !== undefined),
        ).toBe(true)
    })
})
