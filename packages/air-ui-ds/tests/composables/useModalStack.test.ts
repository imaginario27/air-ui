import { useModalStack } from '@/composables/useModalStack'

describe('useModalStack', () => {
    it('reports only the last modal that was pushed as the top', () => {
        const first = useModalStack()
        const second = useModalStack()

        first.push()
        second.push()

        expect(first.isTop()).toBe(false)
        expect(second.isTop()).toBe(true)

        second.remove()
        first.remove()
    })

    it('gives the top back to the previous modal when the top one is removed', () => {
        const first = useModalStack()
        const second = useModalStack()

        first.push()
        second.push()
        second.remove()

        expect(first.isTop()).toBe(true)

        first.remove()
    })

    it('ignores repeated pushes and removals of a modal that is not open', () => {
        const first = useModalStack()
        const second = useModalStack()

        first.push()
        first.push()
        second.remove()
        first.remove()

        expect(first.isTop()).toBe(false)
    })
})
