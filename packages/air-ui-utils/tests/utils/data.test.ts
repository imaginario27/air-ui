import { delay, getPaginatedData, convertToSelectOptions } from '../../utils/data'

describe('delay', () => {
    afterEach(() => vi.useRealTimers())

    it('resolves only after the given milliseconds', async () => {
        vi.useFakeTimers()
        const done = vi.fn()
        delay(500).then(done)

        await vi.advanceTimersByTimeAsync(499)
        expect(done).not.toHaveBeenCalled()

        await vi.advanceTimersByTimeAsync(1)
        expect(done).toHaveBeenCalledOnce()
    })
})

describe('getPaginatedData', () => {
    const data = [1, 2, 3, 4, 5, 6, 7]

    it('returns the requested page', () => {
        expect(getPaginatedData(data, 1, 3)).toEqual([1, 2, 3])
        expect(getPaginatedData(data, 3, 3)).toEqual([7])
    })

    it('returns an empty array past the last page', () => {
        expect(getPaginatedData(data, 4, 3)).toEqual([])
    })

    it('applies the items limit before paginating', () => {
        expect(getPaginatedData(data, 2, 3, 5)).toEqual([4, 5])
    })

    it('does not mutate the input', () => {
        const copy = [...data]
        getPaginatedData(data, 1, 2, 3)
        expect(data).toEqual(copy)
    })
})

describe('convertToSelectOptions', () => {
    const users = [
        { id: 1, name: 'Ada' },
        { id: 2, name: 'Linus' },
    ]

    it('maps keys and functions to option fields', () => {
        const result = convertToSelectOptions(users, {
            text: 'name',
            value: (u) => `user-${u.id}`,
        })

        expect(result).toEqual([
            { text: 'Ada', value: 'user-1' },
            { text: 'Linus', value: 'user-2' },
        ])
    })

    it('drops items without a value', () => {
        expect(convertToSelectOptions(users, { text: 'name' })).toEqual([])
    })

    it('drops items without text or userDisplayName', () => {
        expect(convertToSelectOptions(users, { value: 'id' })).toEqual([])
    })

    it('keeps items that have userDisplayName instead of text', () => {
        const result = convertToSelectOptions(users, { value: 'id', userDisplayName: 'name' })
        expect(result).toHaveLength(2)
    })

    it('returns an empty array when the input is not an array', () => {
        expect(convertToSelectOptions(null as unknown as [], { text: 'name', value: 'id' })).toEqual([])
    })
})
