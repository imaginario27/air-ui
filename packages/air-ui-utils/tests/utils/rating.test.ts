import { getRatingIndicator } from '../../utils/rating'

const E = 'mdi:star-outline'
const H = 'mdi:star-half-full'
const F = 'mdi:star'

describe('getRatingIndicator', () => {
    it('always returns 5 icons', () => {
        expect(getRatingIndicator(3)).toHaveLength(5)
    })

    it('renders full and empty icons', () => {
        expect(getRatingIndicator(3)).toEqual([F, F, F, E, E])
    })

    it('renders a half icon', () => {
        expect(getRatingIndicator(2.5)).toEqual([F, F, H, E, E])
    })

    it('rounds to the nearest half', () => {
        expect(getRatingIndicator(2.3)).toEqual([F, F, H, E, E])
        expect(getRatingIndicator(2.1)).toEqual([F, F, E, E, E])
    })

    it('clamps out-of-range values', () => {
        expect(getRatingIndicator(-4)).toEqual([E, E, E, E, E])
        expect(getRatingIndicator(9)).toEqual([F, F, F, F, F])
    })

    it('accepts custom icons', () => {
        expect(getRatingIndicator(1.5, 'e', 'h', 'f')).toEqual(['f', 'h', 'e', 'e', 'e'])
    })
})
