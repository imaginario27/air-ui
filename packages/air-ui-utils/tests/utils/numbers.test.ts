import { formatNumberWithThousands } from '../../utils/numbers'

describe('formatNumberWithThousands', () => {
    it('formats with the default en-GB locale', () => {
        expect(formatNumberWithThousands(1234567)).toBe('1,234,567')
    })

    it('respects the locale', () => {
        expect(formatNumberWithThousands(1234.56, 'de-DE')).toBe('1.234,56')
    })

    it('keeps decimals', () => {
        expect(formatNumberWithThousands(1234567.89, 'en-US')).toBe('1,234,567.89')
    })

    it('returns the invalid-number text for NaN and Infinity', () => {
        expect(formatNumberWithThousands(NaN)).toBe('Not a valid number')
        expect(formatNumberWithThousands(Infinity)).toBe('Not a valid number')
    })
})
