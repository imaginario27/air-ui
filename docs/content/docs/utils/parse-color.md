## Usage
```ts
parseColor('#f00')
// -> { r: 255, g: 0, b: 0, a: 1 }

parseColor('#ff000080')
// -> { r: 255, g: 0, b: 0, a: 0.5 }

parseColor('rgba(0, 0, 255, 0.5)')
// -> { r: 0, g: 0, b: 255, a: 0.5 }

parseColor('hsl(120, 100%, 50%)')
// -> { r: 0, g: 255, b: 0, a: 1 }

// Not a color
parseColor('nope')
// -> null
```

It accepts hex with 3, 4, 6 or 8 digits (with or without the `#`), `rgb()` / `rgba()` and `hsl()` / `hsla()`, with commas or spaces. Channels and alpha out of range are clamped.

## Type definition
```ts
export interface RgbaColor {
    r: number // 0 to 255
    g: number // 0 to 255
    b: number // 0 to 255
    a: number // 0 to 1
}

/**
 * Reads a color written as hex (3, 4, 6 or 8 digits, with or without the #), `rgb()`/`rgba()` or `hsl()`/`hsla()`.
 *
 * @param input - Text to read
 * @returns The color in RGB, or null when the text is not a color
 */
export declare const parseColor: (input: string | null | undefined) => RgbaColor | null
```
