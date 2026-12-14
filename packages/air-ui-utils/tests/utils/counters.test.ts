import { getStackCounterContent } from '../../utils/counters'
import { StackCounterType } from '../../../air-ui-ds/models/enums/counters'

describe('getStackCounterContent', () => {
    it('returns an ellipsis for the ELLIPSIS type', () => {
        expect(getStackCounterContent([1, 2, 3], StackCounterType.ELLIPSIS, 1)).toBe('...')
    })

    it('returns an ellipsis when there are no items and no limit', () => {
        expect(getStackCounterContent([], StackCounterType.COUNTER)).toBe('...')
        expect(getStackCounterContent([], StackCounterType.COUNTER, null)).toBe('...')
    })

    it('returns the number of hidden items for the COUNTER type', () => {
        expect(getStackCounterContent([1, 2, 3, 4], StackCounterType.COUNTER, 2)).toBe('+2')
    })

    it('treats a missing limit as zero when there are items', () => {
        expect(getStackCounterContent([1, 2, 3], StackCounterType.COUNTER)).toBe('+3')
    })

    it('caps the counter at +9', () => {
        const items = Array.from({ length: 30 }, (_, i) => i)
        expect(getStackCounterContent(items, StackCounterType.COUNTER, 2)).toBe('+9')
    })
})
