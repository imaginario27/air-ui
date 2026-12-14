import { formatLocalizedDate, formatLocalizedDateTime } from '../../utils/dates'

describe('formatLocalizedDate', () => {
    it('formats a plain date without timezone shifts', () => {
        expect(formatLocalizedDate('2025-09-24', 'en')).toBe('September 24, 2025')
    })

    it('respects the locale', () => {
        expect(formatLocalizedDate('2025-09-24', 'es')).toBe('24 de septiembre de 2025')
    })

    it('formats ISO strings in UTC', () => {
        expect(formatLocalizedDate('2025-09-24T00:00:00Z', 'en')).toBe('September 24, 2025')
    })

    it('returns an empty string for empty or invalid input', () => {
        expect(formatLocalizedDate('')).toBe('')
        expect(formatLocalizedDate('not a date')).toBe('')
        expect(formatLocalizedDate('2025-13-45')).toBe('')
        expect(formatLocalizedDate('2025-02-30')).toBe('')
        expect(formatLocalizedDate('2025-00-10')).toBe('')
    })
})

describe('formatLocalizedDateTime', () => {
    it('includes the time by default', () => {
        const result = formatLocalizedDateTime(new Date(2025, 8, 20, 10, 15, 22).getTime(), 'en')
        expect(result).toBe('September 20, 2025 (10:15:22)')
    })

    it('omits the time when showTime is false', () => {
        const result = formatLocalizedDateTime(new Date(2025, 8, 20, 10, 15, 22).getTime(), 'en', false)
        expect(result).toBe('September 20, 2025')
    })

    it('returns an empty string for empty or invalid input', () => {
        expect(formatLocalizedDateTime('')).toBe('')
        expect(formatLocalizedDateTime(0)).toBe('')
        expect(formatLocalizedDateTime('nope')).toBe('')
    })
})
