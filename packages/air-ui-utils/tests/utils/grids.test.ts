import { getGridClasses } from '../../utils/grids'

describe('getGridClasses', () => {
    it('builds the responsive classes from the column counts', () => {
        expect(getGridClasses(4, 2, 1)).toBe('grid w-full gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4')
    })

    it('uses a custom gap class', () => {
        expect(getGridClasses(3, 2, 1, 'gap-2')).toContain('gap-2')
    })

    it('falls back to defaults for unsupported counts', () => {
        expect(getGridClasses(99, 99, 99)).toBe('grid w-full gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3')
    })
})
