import { filterAlphabetic } from '../../utils/formFilters'

describe('filterAlphabetic', () => {
    it('removes digits and symbols', () => {
        expect(filterAlphabetic('Ab1c!2d#')).toBe('Abcd')
    })

    it('keeps accented letters and spaces', () => {
        expect(filterAlphabetic('José Ñandú 42')).toBe('José Ñandú ')
    })

    it('returns an empty string when nothing is alphabetic', () => {
        expect(filterAlphabetic('123-456')).toBe('')
    })
})
