## Usage
```ts
const red = { r: 255, g: 0, b: 0, a: 1 }

formatColor(red)
// -> "#ff0000"

formatColor(red, 'rgb')
// -> "rgb(255, 0, 0)"

formatColor({ ...red, a: 0.5 }, 'rgb')
// -> "rgba(255, 0, 0, 0.5)"

formatColor({ ...red, a: 0.5 }, 'hsl')
// -> "hsla(0, 100%, 50%, 0.5)"

formatColor({ ...red, a: 0.5 })
// -> "#ff000080"
```

The alpha is only written when the color is not opaque. An unknown format falls back to hex. Use it with [parseColor](/docs/utils/parse-color) to convert a color from one format to another.

## Type definition
```ts
export interface RgbaColor {
    r: number // 0 to 255
    g: number // 0 to 255
    b: number // 0 to 255
    a: number // 0 to 1
}

/**
 * Writes a color in a format: `hex` (default), `rgb` or `hsl`.
 *
 * @param color - RGB color (channels 0-255, alpha 0-1)
 * @param format - `hex` (default), `rgb` or `hsl`
 * @returns The color written in the format
 */
export declare const formatColor: (color: RgbaColor, format?: string) => string
```
