import { mount } from '@vue/test-utils'
import SVGImage from '@/components/modules/SVGImage.vue'

const svg = '<svg width="24" height="24" viewBox="0 0 24 24"><path fill="#f00" d="M0 0h24v24H0z"/></svg>'
const malicious = '<svg viewBox="0 0 1 1" onload="alert(1)"><script>alert(1)</script><rect width="1" height="1"/></svg>'

const decode = (src: string | undefined) => decodeURIComponent((src ?? '').split(',')[1] ?? '')

describe('SVGImage', () => {
    it('renders the SVG as an image and never as inline markup', () => {
        const wrapper = mount(SVGImage, { props: { src: malicious } })
        expect(wrapper.find('svg').exists()).toBe(false)
        expect(wrapper.find('script').exists()).toBe(false)
        expect(wrapper.html()).not.toContain('<script')
        expect(wrapper.find('img').attributes('src')).toMatch(/^data:image\/svg\+xml/)
    })

    it('strips fixed dimensions and adds the SVG namespace', () => {
        const wrapper = mount(SVGImage, { props: { src: svg } })
        const decoded = decode(wrapper.find('img').attributes('src'))
        expect(decoded).not.toContain('width="24"')
        expect(decoded).not.toContain('height="24"')
        expect(decoded).toContain('xmlns="http://www.w3.org/2000/svg"')
    })

    it('keeps the original colors when no color is provided', () => {
        const wrapper = mount(SVGImage, { props: { src: svg } })
        expect(decode(wrapper.find('img').attributes('src'))).toContain('fill="#f00"')
        expect(wrapper.attributes('style') ?? '').not.toContain('mask')
        expect(wrapper.find('img').classes()).not.toContain('invisible')
    })

    it('repaints with currentColor through a mask when a color is provided', () => {
        const wrapper = mount(SVGImage, { props: { src: svg, color: 'text-icon-primary-brand' } })
        expect(wrapper.classes()).toContain('text-icon-primary-brand')
        expect(wrapper.attributes('style')).toContain('currentcolor')
        expect(wrapper.attributes('style')).toContain('mask')
        expect(wrapper.find('img').classes()).toContain('invisible')
    })

    it('exposes the alt text as an accessible name', () => {
        const wrapper = mount(SVGImage, { props: { src: svg, alt: 'Company logo' } })
        expect(wrapper.attributes('role')).toBe('img')
        expect(wrapper.attributes('aria-label')).toBe('Company logo')
    })
})
