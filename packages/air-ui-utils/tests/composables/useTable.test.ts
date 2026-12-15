import { ref, computed } from 'vue'
import { useTable } from '../../composables/useTable'

describe('useTable', () => {
    beforeEach(() => {
        vi.stubGlobal('ref', ref)
        vi.stubGlobal('computed', computed)
    })

    afterEach(() => vi.unstubAllGlobals())

    const rows = () => ref([{ name: 'bravo' }, { name: 'Alpha' }, { name: 'charlie' }])

    it('returns the data untouched until a sort key is set', () => {
        const data = rows()
        const { sortedData } = useTable(data)
        expect(sortedData.value).toEqual(data.value)
    })

    it('sorts ascending, case-insensitive, on first toggle', () => {
        const { toggleSort, sortedData } = useTable(rows())
        toggleSort('name')
        expect(sortedData.value.map((r) => r.name)).toEqual(['Alpha', 'bravo', 'charlie'])
    })

    it('reverses the order when toggling the same key', () => {
        const { toggleSort, sortedData, sortAsc } = useTable(rows())
        toggleSort('name')
        toggleSort('name')
        expect(sortAsc.value).toBe(false)
        expect(sortedData.value.map((r) => r.name)).toEqual(['charlie', 'bravo', 'Alpha'])
    })

    it('resets to ascending when switching keys', () => {
        const data = ref([{ a: 'x', b: 'y' }])
        const { toggleSort, sortAsc, sortKey } = useTable(data)
        toggleSort('a')
        toggleSort('a')
        toggleSort('b')
        expect(sortKey.value).toBe('b')
        expect(sortAsc.value).toBe(true)
    })

    it('does not mutate the source array', () => {
        const data = rows()
        const { toggleSort, sortedData } = useTable(data)
        toggleSort('name')
        void sortedData.value
        expect(data.value.map((r) => r.name)).toEqual(['bravo', 'Alpha', 'charlie'])
    })
})
