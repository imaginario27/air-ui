import { encodeSvgToDataURI } from '../../utils/encoding'

describe('encodeSvgToDataURI', () => {
    const prefix = 'data:image/svg+xml;charset=utf8,'

    it('adds the xmlns attribute when missing', () => {
        const uri = encodeSvgToDataURI('<svg viewBox="0 0 1 1"></svg>')
        expect(uri.startsWith(prefix)).toBe(true)
        expect(decodeURIComponent(uri.slice(prefix.length))).toBe(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"></svg>',
        )
    })

    it('keeps an existing xmlns attribute untouched', () => {
        const svg = '<svg xmlns="http://www.w3.org/2000/svg"></svg>'
        expect(decodeURIComponent(encodeSvgToDataURI(svg).slice(prefix.length))).toBe(svg)
    })

    it('url-encodes reserved characters', () => {
        const uri = encodeSvgToDataURI('<svg></svg>')
        expect(uri.slice(prefix.length)).not.toMatch(/[<>"#]/)
    })
})
