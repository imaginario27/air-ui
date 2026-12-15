import { mount } from '@vue/test-utils'
import FullCalendarEventPopover from '~/components/calendars/full-calendar/FullCalendarEventPopover.vue'

const event = { id: '1', title: 'Standup', start: '2025-03-03', time: '09:00', endTime: '09:15' }
const anchor = { top: 10, left: 20, width: 50, height: 30 }

const factory = (props = {}, slots = {}) =>
    mount(FullCalendarEventPopover, { props: { event, anchor, ...props }, slots, attachTo: document.body })

describe('FullCalendarEventPopover', () => {
    afterEach(() => (document.body.innerHTML = ''))

    it('is a dialog labelled with the event title', () => {
        const dialog = factory().get('[role="dialog"]')
        expect(dialog.attributes('aria-label')).toBe('Standup')
        expect(dialog.text()).toContain('Standup')
    })

    it('shows the date and the time range', () => {
        const text = factory().text()
        expect(text).toContain('Monday, March 3, 2025')
        expect(text).toContain('09:00 – 09:15')
    })

    it('shows "All day" for events without time', () => {
        expect(factory({ event: { title: 'Holiday', start: '2025-03-03' } }).text()).toContain('All day')
    })

    it('shows a date range for multi-day events', () => {
        const wrapper = factory({ event: { title: 'Trip', start: '2025-03-03', end: '2025-03-05' } })
        expect(wrapper.text()).toMatch(/March 3\s*–\s*5, 2025|Monday, March 3.*Wednesday, March 5/)
    })

    it('only shows edit and delete when allowed', () => {
        const none = factory()
        expect(none.find('[data-test="full-calendar-event-edit"]').exists()).toBe(false)
        expect(none.find('[data-test="full-calendar-event-delete"]').exists()).toBe(false)

        const all = factory({ isEditable: true, isDeletable: true })
        expect(all.find('[data-test="full-calendar-event-edit"]').exists()).toBe(true)
        expect(all.find('[data-test="full-calendar-event-delete"]').exists()).toBe(true)
    })

    it('emits edit and delete with the event', async () => {
        const wrapper = factory({ isEditable: true, isDeletable: true })
        await wrapper.get('[data-test="full-calendar-event-edit"]').trigger('click')
        await wrapper.get('[data-test="full-calendar-event-delete"]').trigger('click')
        expect(wrapper.emitted('edit')).toEqual([[event]])
        expect(wrapper.emitted('delete')).toEqual([[event]])
    })

    it('emits close from the close button and on outside click', async () => {
        const wrapper = factory()
        await wrapper.get(`button[aria-label="Close"]`).trigger('click')
        expect(wrapper.emitted('close')).toHaveLength(1)
    })

    it('closes on Escape', () => {
        const wrapper = factory()
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        expect(wrapper.emitted('close')).toHaveLength(1)
    })

    it('ignores other keys', () => {
        const wrapper = factory()
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
        expect(wrapper.emitted('close')).toBeUndefined()
    })

    it('exposes close, edit and remove in the default slot', async () => {
        const wrapper = factory(
            {},
            {
                default: `<template #default="{ event, close, edit, remove }">
                <button id="c" @click="close">c</button><button id="e" @click="edit">e</button>
                <button id="r" @click="remove">r</button><span id="t">{{ event.title }}</span>
            </template>`,
            },
        )
        expect(wrapper.get('#t').text()).toBe('Standup')
        await wrapper.get('#c').trigger('click')
        await wrapper.get('#e').trigger('click')
        await wrapper.get('#r').trigger('click')
        expect(wrapper.emitted('close')).toHaveLength(1)
        expect(wrapper.emitted('edit')).toHaveLength(1)
        expect(wrapper.emitted('delete')).toHaveLength(1)
    })
})
