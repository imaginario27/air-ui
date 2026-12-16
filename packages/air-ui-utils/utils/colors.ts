const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const roundTo = (value: number, decimals: number) => {
    const factor = 10 ** decimals

    return Math.round(value * factor) / factor
}

const toHexPair = (value: number) =>
    Math.round(clamp(value, 0, 255))
        .toString(16)
        .padStart(2, '0')

/**
 * Converts an RGB color into HSV. The hue of a gray is 0, since it has none.
 *
 * @param color - RGB color (channels 0-255, alpha 0-1)
 * @returns The same color in HSV
 * @example
 * rgbaToHsva({ r: 255, g: 0, b: 0, a: 1 })
 * // { h: 0, s: 100, v: 100, a: 1 }
 */
export const rgbaToHsva = ({ r, g, b, a }: RgbaColor): HsvaColor => {
    const red = r / 255
    const green = g / 255
    const blue = b / 255
    const max = Math.max(red, green, blue)
    const delta = max - Math.min(red, green, blue)

    let hue = 0
    if (delta !== 0) {
        if (max === red) hue = ((green - blue) / delta) % 6
        else if (max === green) hue = (blue - red) / delta + 2
        else hue = (red - green) / delta + 4
    }

    return {
        h: roundTo((hue * 60 + 360) % 360, 2),
        s: max === 0 ? 0 : roundTo((delta / max) * 100, 2),
        v: roundTo(max * 100, 2),
        a,
    }
}

/**
 * Converts an HSV color into RGB.
 *
 * @param color - HSV color (hue 0-360, saturation and value 0-100, alpha 0-1)
 * @returns The same color in RGB
 * @example
 * hsvaToRgba({ h: 120, s: 100, v: 100, a: 1 })
 * // { r: 0, g: 255, b: 0, a: 1 }
 */
export const hsvaToRgba = ({ h, s, v, a }: HsvaColor): RgbaColor => {
    const saturation = clamp(s, 0, 100) / 100
    const value = clamp(v, 0, 100) / 100
    const hue = ((h % 360) + 360) % 360

    const channel = (offset: number) => {
        const k = (offset + hue / 60) % 6

        return Math.round((value - value * saturation * Math.max(Math.min(k, 4 - k, 1), 0)) * 255)
    }

    return { r: channel(5), g: channel(3), b: channel(1), a }
}

/**
 * Converts an RGB color into HSL.
 *
 * @param color - RGB color (channels 0-255, alpha 0-1)
 * @returns The same color in HSL
 * @example
 * rgbaToHsla({ r: 255, g: 0, b: 0, a: 1 })
 * // { h: 0, s: 100, l: 50, a: 1 }
 */
export const rgbaToHsla = (color: RgbaColor): HslaColor => {
    const { h, s, v, a } = rgbaToHsva(color)
    const value = v / 100
    const saturation = s / 100
    const lightness = value * (1 - saturation / 2)
    const hslSaturation =
        lightness === 0 || lightness === 1 ? 0 : (value - lightness) / Math.min(lightness, 1 - lightness)

    return { h, s: Math.round(hslSaturation * 100), l: Math.round(lightness * 100), a }
}

/**
 * Converts an HSL color into RGB.
 *
 * @param color - HSL color (hue 0-360, saturation and lightness 0-100, alpha 0-1)
 * @returns The same color in RGB
 * @example
 * hslaToRgba({ h: 240, s: 100, l: 50, a: 1 })
 * // { r: 0, g: 0, b: 255, a: 1 }
 */
export const hslaToRgba = ({ h, s, l, a }: HslaColor): RgbaColor => {
    const saturation = clamp(s, 0, 100) / 100
    const lightness = clamp(l, 0, 100) / 100
    const value = lightness + saturation * Math.min(lightness, 1 - lightness)

    return hsvaToRgba({ h, s: value === 0 ? 0 : 2 * (1 - lightness / value) * 100, v: value * 100, a })
}

/**
 * Writes a color as hex. The alpha is only written when the color is not opaque.
 *
 * @param color - RGB color (channels 0-255, alpha 0-1)
 * @returns A `#rrggbb` string, or `#rrggbbaa` when the alpha is below 1
 * @example
 * rgbaToHex({ r: 255, g: 0, b: 0, a: 1 })   // "#ff0000"
 * rgbaToHex({ r: 255, g: 0, b: 0, a: 0.5 }) // "#ff000080"
 */
export const rgbaToHex = ({ r, g, b, a }: RgbaColor): string => {
    const alpha = a < 1 ? toHexPair(a * 255) : ''

    return `#${toHexPair(r)}${toHexPair(g)}${toHexPair(b)}${alpha}`
}

const HEX_PATTERN = /^#?([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i

const parseHex = (text: string): RgbaColor | null => {
    const match = HEX_PATTERN.exec(text)
    if (!match) return null

    const digits = match[1]!.length <= 4 ? [...match[1]!].map((char) => char + char).join('') : match[1]!
    const channel = (index: number) => Number.parseInt(digits.slice(index * 2, index * 2 + 2), 16)

    return { r: channel(0), g: channel(1), b: channel(2), a: digits.length === 8 ? roundTo(channel(3) / 255, 2) : 1 }
}

const FUNCTION_PATTERN = /^(rgb|hsl)a?\(\s*([^)]+)\)$/i

const parseAlpha = (text: string | undefined) => {
    if (text === undefined) return 1

    const value = text.endsWith('%') ? Number.parseFloat(text) / 100 : Number.parseFloat(text)

    return Number.isNaN(value) ? Number.NaN : clamp(value, 0, 1)
}

const parseFunction = (text: string): RgbaColor | null => {
    const match = FUNCTION_PATTERN.exec(text)
    if (!match) return null

    const parts = match[2]!.split(/[\s,/]+/).filter(Boolean)
    if (parts.length < 3 || parts.length > 4) return null

    const numbers = parts.slice(0, 3).map((part) => Number.parseFloat(part))
    const a = parseAlpha(parts[3])
    if (numbers.some((value) => Number.isNaN(value)) || Number.isNaN(a)) return null

    const [first, second, third] = numbers as [number, number, number]

    if (match[1]!.toLowerCase() === 'rgb') {
        const channel = (value: number, part: string | undefined) =>
            Math.round(clamp(part?.endsWith('%') ? (value / 100) * 255 : value, 0, 255))

        return { r: channel(first, parts[0]), g: channel(second, parts[1]), b: channel(third, parts[2]), a }
    }

    return hslaToRgba({ h: first, s: clamp(second, 0, 100), l: clamp(third, 0, 100), a })
}

/**
 * Reads a color written as hex (3, 4, 6 or 8 digits, with or without the #), `rgb()`/`rgba()` or `hsl()`/`hsla()`.
 * Returns null when the text is not a color.
 *
 * @param input - Text to read
 * @returns The color in RGB, or null when the text is not a color
 * @example
 * parseColor('#f00')                 // { r: 255, g: 0, b: 0, a: 1 }
 * parseColor('rgba(0, 0, 255, 0.5)') // { r: 0, g: 0, b: 255, a: 0.5 }
 * parseColor('hsl(120, 100%, 50%)')  // { r: 0, g: 255, b: 0, a: 1 }
 * parseColor('nope')                 // null
 */
export const parseColor = (input: string | null | undefined): RgbaColor | null => {
    const text = (input ?? '').trim()
    if (!text) return null

    return parseHex(text) ?? parseFunction(text)
}

/**
 * Writes a color in a format: `hex` (default), `rgb` or `hsl`. The `rgb` and `hsl` formats use the
 * `rgba()`/`hsla()` notation only when the color is not opaque.
 *
 * @param color - RGB color (channels 0-255, alpha 0-1)
 * @param format - `hex` (default), `rgb` or `hsl`
 * @returns The color written in the format
 * @example
 * formatColor({ r: 255, g: 0, b: 0, a: 1 }, 'rgb')   // "rgb(255, 0, 0)"
 * formatColor({ r: 255, g: 0, b: 0, a: 0.5 }, 'hsl') // "hsla(0, 100%, 50%, 0.5)"
 */
export const formatColor = (color: RgbaColor, format: string = 'hex'): string => {
    const alpha = roundTo(color.a, 2)

    if (format === 'rgb') {
        const { r, g, b } = color

        return alpha < 1 ? `rgba(${r}, ${g}, ${b}, ${alpha})` : `rgb(${r}, ${g}, ${b})`
    }

    if (format === 'hsl') {
        const { h, s, l } = rgbaToHsla(color)

        return alpha < 1 ? `hsla(${h}, ${s}%, ${l}%, ${alpha})` : `hsl(${h}, ${s}%, ${l}%)`
    }

    return rgbaToHex({ ...color, a: alpha })
}
