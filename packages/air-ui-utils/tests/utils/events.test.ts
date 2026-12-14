import { openEmailApp } from '../../utils/events'

describe('openEmailApp', () => {
    const originalLocation = window.location
    let location: { href: string }

    beforeEach(() => {
        location = { href: '' }
        Object.defineProperty(window, 'location', { value: location, writable: true, configurable: true })
    })

    afterEach(() => {
        Object.defineProperty(window, 'location', { value: originalLocation, writable: true, configurable: true })
    })

    it('opens a mailto link with the plain address', () => {
        openEmailApp('hello@example.com')
        expect(location.href).toBe('mailto:hello@example.com')
    })

    it('does nothing for an empty address', () => {
        openEmailApp('')
        expect(location.href).toBe('')
    })

    it('encodes characters that could inject extra mailto fields', () => {
        openEmailApp('a@b.com?subject=x&body=y')
        expect(location.href).toBe('mailto:a@b.com%3Fsubject%3Dx%26body%3Dy')
        expect(location.href).not.toContain('?')
        expect(location.href).not.toContain('&')
    })
})
