import { useFocusTrap } from '@/composables/useFocusTrap'

describe('useFocusTrap', () => {
    const setup = (isActive = () => true) => {
        const container = document.createElement('div')
        container.tabIndex = -1
        container.innerHTML = '<button id="a">A</button><button id="b" disabled>B</button><input id="c" />'
        document.body.appendChild(container)

        const trap = useFocusTrap(ref(container), isActive)
        return {
            container,
            trap,
            first: container.querySelector<HTMLElement>('#a')!,
            last: container.querySelector<HTMLElement>('#c')!,
        }
    }

    afterEach(() => {
        document.body.innerHTML = ''
    })

    it('lists only enabled focusable elements', () => {
        const { trap } = setup()

        expect(trap.getFocusableElements().map((el) => el.id)).toEqual(['a', 'c'])
    })

    it('wraps focus from the last to the first element on Tab', () => {
        const { trap, first, last } = setup()
        last.focus()
        const event = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true })

        trap.handleTabKey(event)

        expect(event.defaultPrevented).toBe(true)
        expect(document.activeElement).toBe(first)
    })

    it('wraps focus from the first to the last element on Shift+Tab', () => {
        const { trap, first, last } = setup()
        first.focus()
        const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, cancelable: true })

        trap.handleTabKey(event)

        expect(event.defaultPrevented).toBe(true)
        expect(document.activeElement).toBe(last)
    })

    it('does nothing when it is not active', () => {
        const { trap, last } = setup(() => false)
        last.focus()
        const event = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true })

        trap.handleTabKey(event)

        expect(event.defaultPrevented).toBe(false)
    })
})
