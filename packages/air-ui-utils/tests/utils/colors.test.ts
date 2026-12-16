import { formatColor, hslaToRgba, hsvaToRgba, parseColor, rgbaToHex, rgbaToHsla, rgbaToHsva } from '../../utils/colors'

describe('parseColor', () => {
    it.each([
        ['#f00', { r: 255, g: 0, b: 0, a: 1 }],
        ['ff0000', { r: 255, g: 0, b: 0, a: 1 }],
        ['#FF000080', { r: 255, g: 0, b: 0, a: 0.5 }],
        ['#f008', { r: 255, g: 0, b: 0, a: 0.53 }],
        ['rgb(0, 0, 255)', { r: 0, g: 0, b: 255, a: 1 }],
        ['rgba(0, 0, 255, 0.5)', { r: 0, g: 0, b: 255, a: 0.5 }],
        ['rgb(0 0 255 / 50%)', { r: 0, g: 0, b: 255, a: 0.5 }],
        ['hsl(120, 100%, 50%)', { r: 0, g: 255, b: 0, a: 1 }],
        ['hsla(240, 100%, 50%, 0.25)', { r: 0, g: 0, b: 255, a: 0.25 }],
    ])('reads %s', (input, expected) => {
        expect(parseColor(input)).toEqual(expected)
    })

    it.each(['', '   ', 'nope', '#12', '#12345', 'rgb(1, 2)', 'rgb(a, b, c)', 'hsl(1, 2%, 3%, 4, 5)'])(
        'returns null for %j',
        (input) => {
            expect(parseColor(input)).toBeNull()
        },
    )

    it('returns null for null and undefined', () => {
        expect(parseColor(null)).toBeNull()
        expect(parseColor(undefined)).toBeNull()
    })

    it('clamps the channels and the alpha', () => {
        expect(parseColor('rgba(300, -5, 0, 4)')).toEqual({ r: 255, g: 0, b: 0, a: 1 })
    })
})

describe('rgbaToHex', () => {
    it('omits the alpha when opaque', () => {
        expect(rgbaToHex({ r: 255, g: 0, b: 0, a: 1 })).toBe('#ff0000')
    })

    it('writes the alpha when not opaque', () => {
        expect(rgbaToHex({ r: 255, g: 0, b: 0, a: 0.5 })).toBe('#ff000080')
    })
})

describe('conversions', () => {
    it.each([
        [
            { r: 255, g: 0, b: 0, a: 1 },
            { h: 0, s: 100, v: 100, a: 1 },
        ],
        [
            { r: 0, g: 255, b: 0, a: 1 },
            { h: 120, s: 100, v: 100, a: 1 },
        ],
        [
            { r: 0, g: 0, b: 255, a: 1 },
            { h: 240, s: 100, v: 100, a: 1 },
        ],
        [
            { r: 128, g: 128, b: 128, a: 1 },
            { h: 0, s: 0, v: 50.2, a: 1 },
        ],
        [
            { r: 0, g: 0, b: 0, a: 1 },
            { h: 0, s: 0, v: 0, a: 1 },
        ],
    ])('converts %j to HSV', (rgba, hsva) => {
        expect(rgbaToHsva(rgba)).toEqual(hsva)
    })

    it('round-trips RGB through HSV', () => {
        const color = { r: 52, g: 120, b: 201, a: 0.7 }

        expect(hsvaToRgba(rgbaToHsva(color))).toEqual(color)
    })

    it('converts to and from HSL', () => {
        expect(rgbaToHsla({ r: 255, g: 0, b: 0, a: 1 })).toEqual({ h: 0, s: 100, l: 50, a: 1 })
        expect(rgbaToHsla({ r: 255, g: 255, b: 255, a: 1 })).toEqual({ h: 0, s: 0, l: 100, a: 1 })
        expect(hslaToRgba({ h: 240, s: 100, l: 50, a: 1 })).toEqual({ r: 0, g: 0, b: 255, a: 1 })
        expect(hslaToRgba({ h: 0, s: 0, l: 0, a: 1 })).toEqual({ r: 0, g: 0, b: 0, a: 1 })
    })

    it('wraps the hue', () => {
        expect(hsvaToRgba({ h: 480, s: 100, v: 100, a: 1 })).toEqual(hsvaToRgba({ h: 120, s: 100, v: 100, a: 1 }))
    })
})

describe('formatColor', () => {
    const red = { r: 255, g: 0, b: 0, a: 1 }
    const halfRed = { ...red, a: 0.5 }

    it('writes hex by default', () => {
        expect(formatColor(red)).toBe('#ff0000')
        expect(formatColor(halfRed)).toBe('#ff000080')
    })

    it('writes rgb and rgba', () => {
        expect(formatColor(red, 'rgb')).toBe('rgb(255, 0, 0)')
        expect(formatColor(halfRed, 'rgb')).toBe('rgba(255, 0, 0, 0.5)')
    })

    it('writes hsl and hsla', () => {
        expect(formatColor(red, 'hsl')).toBe('hsl(0, 100%, 50%)')
        expect(formatColor(halfRed, 'hsl')).toBe('hsla(0, 100%, 50%, 0.5)')
    })

    it('falls back to hex for an unknown format', () => {
        expect(formatColor(red, 'nope')).toBe('#ff0000')
    })
})
