// Red, green and blue go from 0 to 255 and the alpha from 0 to 1
export interface RgbaColor {
    r: number
    g: number
    b: number
    a: number
}

// Hue goes from 0 to 360, saturation and value from 0 to 100 and the alpha from 0 to 1
export interface HsvaColor {
    h: number
    s: number
    v: number
    a: number
}

// Hue goes from 0 to 360, saturation and lightness from 0 to 100 and the alpha from 0 to 1
export interface HslaColor {
    h: number
    s: number
    l: number
    a: number
}
