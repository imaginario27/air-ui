import { mount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import ToggleButton from '@/components/buttons/toggle/ToggleButton.vue'
import ToggleIconButton from '@/components/buttons/toggle/ToggleIconButton.vue'
import PaginationButton from '@/components/buttons/PaginationButton.vue'
import Collapsible from '@/components/collapsibles/Collapsible.vue'
import Rating from '@/components/rating/Rating.vue'
import Badge from '@/components/badges/Badge.vue'

const check = async (component: any, props: Record<string, unknown> = {}, slots: Record<string, string> = {}) => {
    const wrapper = mount(component, { props, slots, attachTo: document.body })
    const results = await axe(wrapper.element as HTMLElement)
    wrapper.unmount()
    return results
}

describe('Accessibility (axe)', () => {
    it('ToggleButton has no violations', async () => {
        expect(await check(ToggleButton, { text: 'Bold' })).toHaveNoViolations()
    })

    it('ToggleIconButton has no violations', async () => {
        expect(await check(ToggleIconButton, { ariaLabel: 'Bold' })).toHaveNoViolations()
    })

    it('PaginationButton has no violations', async () => {
        expect(await check(PaginationButton, { ariaLabel: 'Page 1' }, { default: '1' })).toHaveNoViolations()
    })

    it('Collapsible has no violations', async () => {
        expect(await check(Collapsible, { title: 'Title' }, { default: 'Content' })).toHaveNoViolations()
    })

    it('interactive Rating has no violations', async () => {
        expect(await check(Rating, { isInteractive: true, modelValue: 2 })).toHaveNoViolations()
    })

    it('closeable Badge has no violations', async () => {
        expect(await check(Badge, { text: 'New', closeable: true })).toHaveNoViolations()
    })
})
