import { mount } from '@vue/test-utils'
import FullCalendarTimeGrid from '~/components/calendars/full-calendar/FullCalendarTimeGrid.vue'

const days = ['2025-03-03', '2025-03-04', '2025-03-05']
const events = [
    { id: '1', title: 'Standup', start: '2025-03-03', time: '09:00', endTime: '10:00' },
    { id: '2', title: 'Holiday', start: '2025-03-04' },
]

const factory = (props = {}) => mount(FullCalendarTimeGrid, { props: { days, events, ...props } })

describe('FullCalendarTimeGrid', () => {
    afterEach(() => vi.useRealTimers())

    it('renders one header button and one column per day', () => {
        const wrapper = factory()
        expect(wrapper.findAll('[data-test="full-calendar-day-column"]')).toHaveLength(3)
        expect(wrapper.findAll('button[aria-pressed]')).toHaveLength(3)
    })

    it('labels the header days with weekday and number', () => {
        const first = factory().get('button[aria-pressed]')
        expect(first.text()).toContain('Mon')
        expect(first.text()).toContain('3')
    })

    it('labels 23 hours, honouring the hour format', () => {
        const h24 = factory().findAll('span.absolute')
        expect(h24).toHaveLength(23)
        expect(h24[12]!.text()).toBe('13:00')

        const h12 = factory({ hourFormat: HourFormat.HOURS_12 }).findAll('span.absolute')
        expect(h12[12]!.text()).toMatch(/1:00\s?PM/)
    })

    it('renders timed events in their day and all-day events in the header', () => {
        const wrapper = factory()
        const columns = wrapper.findAll('[data-test="full-calendar-day-column"]')
        expect(columns[0]!.text()).toContain('Standup')
        expect(columns[1]!.text()).not.toContain('Holiday')
        expect(wrapper.get('[data-test="full-calendar-all-day"]').text()).toContain('Holiday')
    })

    it('omits the all-day row when there are no all-day events', () => {
        expect(
            factory({ events: [events[0]] })
                .find('[data-test="full-calendar-all-day"]')
                .exists(),
        ).toBe(false)
    })

    it('emits day-click with the ISO date', async () => {
        const wrapper = factory()
        await wrapper.findAll('button[aria-pressed]')[1]!.trigger('click')
        expect(wrapper.emitted('day-click')).toEqual([['2025-03-04']])
    })

    it('emits event-click without also emitting slot-click', async () => {
        const wrapper = factory()
        await wrapper.get('[data-test="full-calendar-day-column"] button').trigger('click')
        expect(wrapper.emitted('event-click')![0]![0]).toMatchObject({ id: '1' })
        expect(wrapper.emitted('slot-click')).toBeUndefined()
    })

    it('emits slot-click with the half hour that was clicked', async () => {
        const wrapper = factory({ events: [] })
        const column = wrapper.get('[data-test="full-calendar-day-column"]')
        vi.spyOn(column.element, 'getBoundingClientRect').mockReturnValue({ top: 0 } as DOMRect)
        // clientY = 2.6 hours (hour height * 2.6) → 02:30
        await column.trigger('click', { clientY: FULL_CALENDAR_HOUR_HEIGHT * 2.6 })
        expect(wrapper.emitted('slot-click')).toEqual([[{ date: '2025-03-03', time: '02:30' }]])
    })

    it('does not emit slot-click when disabled', async () => {
        const wrapper = factory({ events: [], disabled: true })
        await wrapper.get('[data-test="full-calendar-day-column"]').trigger('click')
        expect(wrapper.emitted('slot-click')).toBeUndefined()
    })

    it('draws the current-time line only on today', () => {
        vi.useFakeTimers({ toFake: ['Date'] })
        vi.setSystemTime(new Date(2025, 2, 4, 12, 0))
        const wrapper = factory()
        const columns = wrapper.findAll('[data-test="full-calendar-day-column"]')
        expect(wrapper.findAll('[data-test="full-calendar-now"]')).toHaveLength(1)
        expect(columns[1]!.find('[data-test="full-calendar-now"]').exists()).toBe(true)
    })

    it('clears its timer on unmount', () => {
        const spy = vi.spyOn(globalThis, 'clearInterval')
        factory().unmount()
        expect(spy).toHaveBeenCalled()
    })
})
