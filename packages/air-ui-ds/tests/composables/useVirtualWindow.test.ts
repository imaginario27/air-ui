import { useVirtualWindow } from '~/composables/useVirtualWindow'

const makeItems = (count: number) => Array.from({ length: count }, (_, index) => `item-${index}`)

describe('useVirtualWindow', () => {
    it('returns the whole list when it is not enabled', () => {
        const { visibleItems, offsetTop } = useVirtualWindow(makeItems(500), { itemHeight: 36, enabled: false })

        expect(visibleItems.value).toHaveLength(500)
        expect(offsetTop.value).toBe(0)
    })

    it('renders only the rows around the viewport', () => {
        const { visibleItems, totalHeight, offsetTop } = useVirtualWindow(makeItems(10000), {
            itemHeight: 36,
            overscan: 2,
            viewportHeight: 200,
        })

        // ceil(200 / 36) = 6 rows + 2 overscan
        expect(visibleItems.value).toHaveLength(8)
        expect(visibleItems.value[0]).toEqual({ item: 'item-0', index: 0 })
        expect(totalHeight.value).toBe(360000)
        expect(offsetTop.value).toBe(0)
    })

    it('moves the window when the container scrolls', () => {
        const list = useVirtualWindow(makeItems(1000), { itemHeight: 40, overscan: 1, viewportHeight: 200 })
        const element = document.createElement('div')
        element.scrollTop = 4000
        list.setScroller(element)

        const indexes = list.visibleItems.value.map(({ index }) => index)

        expect(indexes[0]).toBe(99)
        expect(indexes.at(-1)).toBe(105)
        expect(list.offsetTop.value).toBe(99 * 40)

        element.scrollTop = 0
        list.onScroll()
        expect(list.visibleItems.value[0]!.index).toBe(0)
    })

    it('keeps the window valid when the list shrinks below the scroll position', () => {
        const items = ref(makeItems(1000))
        const list = useVirtualWindow(items, { itemHeight: 40, overscan: 0, viewportHeight: 200 })
        const element = document.createElement('div')
        element.scrollTop = 30000
        list.setScroller(element)

        items.value = makeItems(10)

        expect(list.visibleItems.value.length).toBeGreaterThan(0)
        expect(list.visibleItems.value.at(-1)!.index).toBe(9)
    })

    it('reacts to a change of the item height', () => {
        const itemHeight = ref(36)
        const list = useVirtualWindow(makeItems(100), { itemHeight, overscan: 0, viewportHeight: 200 })

        expect(list.totalHeight.value).toBe(3600)

        itemHeight.value = 44
        expect(list.totalHeight.value).toBe(4400)
        expect(list.visibleItems.value).toHaveLength(5)
    })

    it('scrolls to an index only as far as needed', () => {
        const list = useVirtualWindow(makeItems(1000), { itemHeight: 40, viewportHeight: 200 })
        const element = document.createElement('div')
        list.setScroller(element)

        // Below the viewport: aligned to the bottom edge
        list.scrollToIndex(10)
        expect(element.scrollTop).toBe(10 * 40 + 40 - 200)

        // Already visible: untouched
        list.scrollToIndex(8)
        expect(element.scrollTop).toBe(240)

        // Above the viewport: aligned to the top edge
        list.scrollToIndex(2)
        expect(element.scrollTop).toBe(80)
    })

    it('ignores scrollToIndex without a scroller, when disabled or with a negative index', () => {
        const noScroller = useVirtualWindow(makeItems(10), { itemHeight: 40 })
        expect(() => noScroller.scrollToIndex(5)).not.toThrow()

        const disabled = useVirtualWindow(makeItems(100), { itemHeight: 40, enabled: false })
        const element = document.createElement('div')
        disabled.setScroller(element)
        disabled.scrollToIndex(50)
        expect(element.scrollTop).toBe(0)

        const enabled = useVirtualWindow(makeItems(100), { itemHeight: 40 })
        enabled.setScroller(element)
        enabled.scrollToIndex(-1)
        expect(element.scrollTop).toBe(0)
    })

    it('resets the scroll position', () => {
        const list = useVirtualWindow(makeItems(1000), { itemHeight: 40, overscan: 0, viewportHeight: 200 })
        const element = document.createElement('div')
        element.scrollTop = 4000
        list.setScroller(element)

        list.reset()

        expect(element.scrollTop).toBe(0)
        expect(list.visibleItems.value[0]!.index).toBe(0)
    })

    it('goes back to the top when the scroller is removed', () => {
        const list = useVirtualWindow(makeItems(1000), { itemHeight: 40, overscan: 0, viewportHeight: 200 })
        const element = document.createElement('div')
        element.scrollTop = 4000
        list.setScroller(element)

        list.setScroller(null)

        expect(list.visibleItems.value[0]!.index).toBe(0)
    })
})
