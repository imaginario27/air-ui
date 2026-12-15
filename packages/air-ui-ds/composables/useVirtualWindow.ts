import { toValue, type MaybeRefOrGetter } from 'vue'

// Windowing for lists of uniform rows. Not VueUse's `useVirtualList`: that one measures the container
// (ResizeObserver) and its `scrollTo` aligns the row to the top, while here the scroll area mounts lazily
// inside a dropdown and the keyboard needs a "nearest" scroll
interface VirtualListOptions {
    // Height (px) of every row. Rows must be uniform
    itemHeight: MaybeRefOrGetter<number>
    // When false the whole list is returned and nothing is virtualized
    enabled?: MaybeRefOrGetter<boolean>
    // Extra rows rendered above and below the visible window
    overscan?: number
    // Fallback height (px) of the scroll area, used until it can be measured
    viewportHeight?: number
}

export const useVirtualWindow = <T>(items: MaybeRefOrGetter<T[]>, options: VirtualListOptions) => {
    const overscan = options.overscan ?? 4
    const fallbackViewportHeight = options.viewportHeight ?? 200

    // States
    const scroller = shallowRef<HTMLElement | null>(null)
    const scrollTop = ref(0)

    // Computed
    const isEnabled = computed(() => toValue(options.enabled ?? true))
    const rowHeight = computed(() => Math.max(1, toValue(options.itemHeight)))
    const total = computed(() => toValue(items).length)
    const totalHeight = computed(() => total.value * rowHeight.value)

    const range = computed(() => {
        if (!isEnabled.value) return { start: 0, end: total.value }

        // The list can shrink (filtering) before the browser reports the clamped scroll position
        const maxScroll = Math.max(0, totalHeight.value - fallbackViewportHeight)
        const top = Math.min(scrollTop.value, maxScroll)

        const start = Math.max(0, Math.floor(top / rowHeight.value) - overscan)
        const end = Math.min(total.value, Math.ceil((top + fallbackViewportHeight) / rowHeight.value) + overscan)

        return { start, end }
    })

    const visibleItems = computed(() =>
        toValue(items)
            .slice(range.value.start, range.value.end)
            .map((item, offset) => ({ item, index: range.value.start + offset })),
    )

    // Space left by the rows that are not rendered above the window
    const offsetTop = computed(() => (isEnabled.value ? range.value.start * rowHeight.value : 0))

    // Methods
    const sync = () => {
        scrollTop.value = scroller.value?.scrollTop ?? 0
    }

    // Function ref for the scroll container. Vue calls it on every patch, not only on mount
    const setScroller = (element: unknown) => {
        const next = (element as HTMLElement | null) ?? null
        if (next === scroller.value) return

        scroller.value = next
        sync()
    }

    const scrollToIndex = (index: number) => {
        const element = scroller.value
        if (!element || !isEnabled.value || index < 0) return

        const top = index * rowHeight.value
        const bottom = top + rowHeight.value
        const viewport = element.clientHeight || fallbackViewportHeight

        if (top < element.scrollTop) {
            element.scrollTop = top
        } else if (bottom > element.scrollTop + viewport) {
            element.scrollTop = bottom - viewport
        }

        sync()
    }

    const reset = () => {
        if (scroller.value) scroller.value.scrollTop = 0
        sync()
    }

    // The browser clamps the scroll position when the list shrinks
    watch(total, () => nextTick(sync))

    return {
        isEnabled,
        rowHeight,
        totalHeight,
        offsetTop,
        visibleItems,
        setScroller,
        onScroll: sync,
        scrollToIndex,
        reset,
    }
}
