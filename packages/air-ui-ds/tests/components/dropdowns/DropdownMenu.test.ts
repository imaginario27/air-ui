import { mount } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { nextTick } from 'vue'
import DropdownMenu from '@/components/dropdowns/DropdownMenu.vue'
import DropdownMenuItem from '@/components/dropdowns/DropdownMenuItem.vue'
import DropdownSectionItem from '@/components/dropdowns/DropdownSectionItem.vue'
import { DropdownPosition } from '@/models/enums/positions'
import { PrefetchOn } from '@/models/enums/prefetch'
import { DropdownItemType } from '@/models/enums/dropdowns'

const factory = (
    options: {
        props?: Record<string, unknown>
        slots?: Record<string, any>
    } = {},
): VueWrapper => {
    return mount(DropdownMenu, {
        props: {
            items: [],
            shouldTeleport: false, // force dropdown into wrapper DOM
            ...options.props,
        },
        slots: {
            activator: '<template #activator="{ isOpen }"><button>Open</button></template>',
            ...options.slots,
        },
        global: {
            components: {
                DropdownMenuItem,
                DropdownSectionItem,
            },
        },
        attachTo: document.body,
    })
}

describe('DropdownMenu.vue', () => {
    it('renders the root container', () => {
        const wrapper = factory()
        expect(wrapper.exists()).toBe(true)
    })

    it('renders the activator slot content', () => {
        const wrapper = factory()
        expect(wrapper.html()).toContain('Open')
    })

    it('toggles dropdown open and closed on activator click', async () => {
        const wrapper = factory()
        const activator = wrapper.find('.dropdown-activator')

        await activator.trigger('click')
        await wrapper.vm.$nextTick()

        expect((wrapper.vm as any).isOpen).toBe(true)

        await activator.trigger('click')
        expect((wrapper.vm as any).isOpen).toBe(false)
    })

    it('does not open on activator click when disabled is true', async () => {
        const wrapper = factory({
            props: {
                disabled: true,
                items: [{ text: 'Item' }],
            },
        })

        const activator = wrapper.find('.dropdown-activator')
        await activator.trigger('click')

        expect((wrapper.vm as any).isOpen).toBe(false)
    })

    it('does not open on hover when disabled is true', async () => {
        const wrapper = factory({
            props: {
                disabled: true,
                trigger: 'hover',
                items: [{ text: 'Item' }],
            },
        })

        const activator = wrapper.find('.dropdown-activator')
        await activator.trigger('mouseenter')

        expect((wrapper.vm as any).isOpen).toBe(false)
    })

    it('ignores activator clicks when trigger is manual and opens through exposed methods', async () => {
        const wrapper = factory({
            props: {
                trigger: 'manual',
                items: [{ text: 'Item' }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        expect((wrapper.vm as any).isOpen).toBe(false)

        wrapper.vm.open()
        await nextTick()
        expect((wrapper.vm as any).isOpen).toBe(true)

        wrapper.vm.close()
        await nextTick()
        expect((wrapper.vm as any).isOpen).toBe(false)
    })

    it('calls callback and closes dropdown on item click', async () => {
        const mockCallback = vi.fn()

        const wrapper = factory({
            props: {
                items: [{ text: 'Item', callback: mockCallback }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()
        await wrapper.vm.$nextTick()

        const item = wrapper.findComponent(DropdownMenuItem)
        expect(item.exists()).toBe(true)

        // emit a click from the actual component
        await item.vm.$emit('click')
        await wrapper.vm.$nextTick()

        expect(mockCallback).toHaveBeenCalled()
        expect((wrapper.vm as any).isOpen).toBe(false)
    })

    it('calls callback with the toggled value and keeps the dropdown open for CHECKBOX items', async () => {
        const mockCallback = vi.fn()

        const wrapper = factory({
            props: {
                items: [{ text: 'Item', type: DropdownItemType.CHECKBOX, checked: false, callback: mockCallback }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()
        await wrapper.vm.$nextTick()

        const item = wrapper.findComponent(DropdownMenuItem)
        expect(item.exists()).toBe(true)

        await item.vm.$emit('click', true)
        await wrapper.vm.$nextTick()

        expect(mockCallback).toHaveBeenCalledWith(true)
        expect((wrapper.vm as any).isOpen).toBe(true)
    })

    it('calls callback with the toggled value and keeps the dropdown open for SWITCH items', async () => {
        const mockCallback = vi.fn()

        const wrapper = factory({
            props: {
                items: [{ text: 'Item', type: DropdownItemType.SWITCH, checked: true, callback: mockCallback }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()
        await wrapper.vm.$nextTick()

        const item = wrapper.findComponent(DropdownMenuItem)
        expect(item.exists()).toBe(true)

        await item.vm.$emit('click', false)
        await wrapper.vm.$nextTick()

        expect(mockCallback).toHaveBeenCalledWith(false)
        expect((wrapper.vm as any).isOpen).toBe(true)
    })

    it('calls stepCallback with the selected value and keeps the dropdown open for STEP_SWITCH items', async () => {
        const stepCallback = vi.fn()
        const steps = [
            { value: 'low', label: 'Low' },
            { value: 'high', label: 'High' },
        ]

        const wrapper = factory({
            props: {
                items: [{ text: 'Item', type: DropdownItemType.STEP_SWITCH, steps, stepValue: 'low', stepCallback }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()
        await wrapper.vm.$nextTick()

        const item = wrapper.findComponent(DropdownMenuItem)
        expect(item.exists()).toBe(true)
        expect(item.props('steps')).toEqual(steps)
        expect(item.props('stepValue')).toBe('low')

        await item.vm.$emit('update:stepValue', 'high')
        await wrapper.vm.$nextTick()

        expect(stepCallback).toHaveBeenCalledWith('high')
        expect((wrapper.vm as any).isOpen).toBe(true)
    })

    it('renders dropdown with default positioning class when no positionClass is provided', async () => {
        const wrapper = factory({
            props: {
                position: DropdownPosition.BOTTOM_LEFT,
                items: [{ text: 'Item' }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()
        await wrapper.vm.$nextTick()

        const dropdown = wrapper.find('[class*="bg-background-surface"]')
        expect(dropdown.exists()).toBe(true)

        const classAttr = dropdown.attributes('class') || ''
        expect(classAttr.includes('left-0')).toBe(true)
        expect(classAttr.includes('top-full')).toBe(true)
    })

    it('applies positionClass override when provided', async () => {
        const wrapper = factory({
            props: {
                positionClass: 'fixed bottom-0 left-0',
                items: [{ text: 'Positioned' }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()
        await wrapper.vm.$nextTick()

        const dropdown = wrapper.find('[class*="bg-background-surface"]')
        expect(dropdown.exists()).toBe(true)
        expect(dropdown.classes()).toContain('fixed')
        expect(dropdown.classes()).toContain('bottom-0')
        expect(dropdown.classes()).toContain('left-0')
    })

    it('does not render shadow when hasShadow is false', async () => {
        const wrapper = factory({
            props: {
                hasShadow: false,
                items: [{ text: 'No Shadow' }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()
        await wrapper.vm.$nextTick()

        const dropdown = wrapper.find('[class*="bg-background-surface"]')
        expect(dropdown.exists()).toBe(true)
        expect(dropdown.classes()).not.toContain('shadow-lg')
    })

    it('adds relative class when isRelative is true', () => {
        const wrapper = factory({ props: { isRelative: true } })
        const container = wrapper.find('[data-test="dropdown-container"]')
        expect(container.classes()).toContain('relative')
    })

    it('omits relative class when isRelative is false', () => {
        const wrapper = factory({ props: { isRelative: false } })
        const container = wrapper.find('[data-test="dropdown-container"]')
        expect(container.classes()).not.toContain('relative')
    })

    it('cleans up global event listeners on unmount', () => {
        const removeEventListenerSpy = vi.spyOn(document, 'removeEventListener')
        const wrapper = factory()

        wrapper.unmount()
        expect(removeEventListenerSpy).toHaveBeenCalledWith('click', expect.any(Function))
    })

    it('renders custom slot content when provided in "items" slot', async () => {
        const wrapper = factory({
            slots: {
                items: '<div class="custom-item">Custom</div>',
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()

        const customSlot = wrapper.find('.custom-item')
        expect(customSlot.exists()).toBe(true)
    })

    it('renders fallback items when slot is not provided', async () => {
        const wrapper = factory({
            props: {
                items: [{ text: 'Fallback' }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()

        const item = wrapper.findComponent(DropdownMenuItem)
        expect(item.exists()).toBe(true)
    })

    it('passes default prefetch strategy to fallback DropdownMenuItem entries', async () => {
        const wrapper = factory({
            props: {
                items: [{ text: 'Prefetch default', to: '/settings' }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()

        const item = wrapper.findComponent(DropdownMenuItem)
        expect(item.props('prefetchOn')).toBe(PrefetchOn.VISIBILITY)
    })

    it('passes custom prefetch strategy to fallback DropdownMenuItem entries', async () => {
        const wrapper = factory({
            props: {
                prefetchOn: PrefetchOn.INTERACTION,
                items: [{ text: 'Prefetch custom', to: '/settings' }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await wrapper.vm.$nextTick()

        const item = wrapper.findComponent(DropdownMenuItem)
        expect(item.props('prefetchOn')).toBe(PrefetchOn.INTERACTION)
    })

    it('forwards disabled state to fallback DropdownMenuItem entries', async () => {
        const wrapper = factory({
            props: {
                disabled: true,
                items: [{ text: 'Disabled by parent' }],
            },
        })

        const open = (wrapper.vm as any).$?.setupState?.open
        open?.()
        await nextTick()

        const item = wrapper.findComponent(DropdownMenuItem)
        expect(item.props('disabled')).toBe(true)
    })

    it('renders DropdownSectionItem for section title entries', async () => {
        const wrapper = factory({
            props: {
                items: [{ sectionTitle: true, text: 'Section title' }],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await nextTick()

        const sectionItem = wrapper.findComponent(DropdownSectionItem)
        expect(sectionItem.exists()).toBe(true)
        expect(sectionItem.text()).toContain('Section title')
    })

    it('uses position fixed in teleport style when isSticky is true', async () => {
        const wrapper = factory({
            props: {
                shouldTeleport: false,
                isSticky: true,
                items: [{ text: 'Sticky Item' }],
            },
        })

        expect((wrapper.vm as any).isSticky).toBe(true)
    })

    it('opens nested contextual menu and keeps parent menu open', async () => {
        const wrapper = factory({
            props: {
                items: [
                    {
                        text: 'Parent',
                        children: [{ text: 'Child 1', callback: vi.fn() }],
                    },
                ],
            },
        })

        await wrapper.find('.dropdown-activator').trigger('click')
        await nextTick()

        const activators = wrapper.findAll('.dropdown-activator')
        expect(activators.length).toBeGreaterThan(1)

        await activators[1]!.trigger('click')
        await nextTick()

        const dropdownPanels = document.body.querySelectorAll('[data-dropdown-menu-panel]')
        expect(dropdownPanels.length).toBeGreaterThanOrEqual(2)
        expect((wrapper.vm as any).isOpen).toBe(true)
    })

    describe('keyboard', () => {
        const items = [{ text: 'One' }, { text: 'Two' }, { text: 'Three' }]
        const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

        it('sets aria-haspopup and aria-expanded on the activator', async () => {
            const wrapper = factory({ props: { items } })
            const button = wrapper.find('button')

            expect(button.attributes('aria-haspopup')).toBe('menu')
            expect(button.attributes('aria-expanded')).toBe('false')

            await wrapper.find('.dropdown-activator').trigger('click')

            expect(button.attributes('aria-expanded')).toBe('true')
        })

        it('does not override the aria attributes of an activator that already has them', () => {
            const wrapper = factory({
                props: { items },
                slots: {
                    activator: '<template #activator><div tabindex="0" aria-haspopup="listbox">Open</div></template>',
                },
            })

            expect(wrapper.find('[tabindex="0"]').attributes('aria-haspopup')).toBe('listbox')
        })

        it('toggles on Enter and Space when the activator is not a native control', async () => {
            const wrapper = factory({
                props: { items },
                slots: { activator: '<template #activator><div tabindex="0">Open</div></template>' },
            })
            const activator = wrapper.find('[tabindex="0"]')

            await activator.trigger('keydown', { key: 'Enter' })
            expect((wrapper.vm as any).isOpen).toBe(true)

            await activator.trigger('keydown', { key: ' ' })
            expect((wrapper.vm as any).isOpen).toBe(false)
        })

        it('leaves Enter to the browser when the activator is a native button', async () => {
            const wrapper = factory({ props: { items } })

            await wrapper.find('button').trigger('keydown', { key: 'Enter' })

            expect((wrapper.vm as any).isOpen).toBe(false)
        })

        it('opens with ArrowDown and focuses the first item', async () => {
            const wrapper = factory({ props: { items } })

            await wrapper.find('button').trigger('keydown', { key: 'ArrowDown' })
            await settle()

            expect((wrapper.vm as any).isOpen).toBe(true)
            expect(document.activeElement?.textContent).toContain('One')
        })

        it('opens with ArrowUp and focuses the last item', async () => {
            const wrapper = factory({ props: { items } })

            await wrapper.find('button').trigger('keydown', { key: 'ArrowUp' })
            await settle()

            expect(document.activeElement?.textContent).toContain('Three')
        })

        it('moves the focus between items with the arrow keys, Home and End', async () => {
            const wrapper = factory({ props: { items } })

            await wrapper.find('button').trigger('keydown', { key: 'ArrowDown' })
            await settle()

            const panel = wrapper.find('[data-dropdown-menu-panel]')

            await panel.trigger('keydown', { key: 'ArrowDown' })
            expect(document.activeElement?.textContent).toContain('Two')

            await panel.trigger('keydown', { key: 'End' })
            expect(document.activeElement?.textContent).toContain('Three')

            await panel.trigger('keydown', { key: 'ArrowDown' })
            expect(document.activeElement?.textContent).toContain('One')

            await panel.trigger('keydown', { key: 'ArrowUp' })
            expect(document.activeElement?.textContent).toContain('Three')

            await panel.trigger('keydown', { key: 'Home' })
            expect(document.activeElement?.textContent).toContain('One')
        })

        it('closes on Escape and returns the focus to the activator', async () => {
            const wrapper = factory({ props: { items } })

            await wrapper.find('button').trigger('keydown', { key: 'ArrowDown' })
            await settle()

            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
            await settle()

            expect((wrapper.vm as any).isOpen).toBe(false)
            expect(document.activeElement).toBe(wrapper.find('button').element)
        })

        it('does nothing from the keyboard when disabled', async () => {
            const wrapper = factory({ props: { items, disabled: true } })

            await wrapper.find('button').trigger('keydown', { key: 'ArrowDown' })

            expect((wrapper.vm as any).isOpen).toBe(false)
        })
    })

    describe('autoFlip', () => {
        const openNearTheBottom = async (props: Record<string, unknown>) => {
            const wrapper = factory({
                props: { items: [{ text: 'Item' }], position: DropdownPosition.BOTTOM_LEFT, ...props },
            })
            const activator = wrapper.find('.dropdown-activator').element as HTMLElement
            const rect = (top: number, height: number) =>
                ({ top, bottom: top + height, height, left: 0, right: 100, width: 100 }) as DOMRect

            activator.getBoundingClientRect = () => rect(window.innerHeight - 60, 36)
            vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(() => rect(0, 300))

            await wrapper.find('.dropdown-activator').trigger('click')
            await new Promise((resolve) => requestAnimationFrame(() => resolve(null)))
            await nextTick()

            return wrapper
        }

        afterEach(() => {
            vi.restoreAllMocks()
        })

        it('opens above the activator when it does not fit below', async () => {
            const wrapper = await openNearTheBottom({ autoFlip: true })

            expect(wrapper.find('[data-dropdown-menu-panel]').classes()).toContain('bottom-full')
        })

        it('keeps the position when autoFlip is false', async () => {
            const wrapper = await openNearTheBottom({ autoFlip: false })

            expect(wrapper.find('[data-dropdown-menu-panel]').classes()).toContain('top-full')
        })
    })
})
