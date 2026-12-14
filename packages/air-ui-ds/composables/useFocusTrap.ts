const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Keeps Tab / Shift+Tab focus inside a container (dialogs, drawers).
 * `isActive` lets stacked overlays trap focus only on the topmost one.
 */
export const useFocusTrap = (
    containerRef: Ref<HTMLElement | null | undefined>,
    isActive: () => boolean = () => true,
) => {
    const getFocusableElements = (container: HTMLElement | null | undefined = containerRef.value) =>
        container ? Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)) : []

    const handleTabKey = (event: KeyboardEvent) => {
        if (event.key !== 'Tab' || !containerRef.value || !isActive()) return

        const focusableElements = getFocusableElements()
        if (focusableElements.length === 0) {
            event.preventDefault()
            containerRef.value.focus()
            return
        }

        const first = focusableElements[0]!
        const last = focusableElements[focusableElements.length - 1]!

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
        }
    }

    return { getFocusableElements, handleTabKey }
}
