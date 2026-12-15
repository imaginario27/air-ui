import { mount } from '@vue/test-utils'
import AppLogo from '~/components/modules/AppLogo.vue'

const factory = (props = {}) =>
    mount(AppLogo, {
        props: { src: '/logo.svg', ...props },
        global: {
            stubs: {
                NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' },
                SVGImage: { props: ['src', 'alt'], template: '<img :src="src" :alt="alt" />' },
            },
        },
    })

describe('AppLogo', () => {
    it('links to the home page by default', () => {
        expect(factory().get('a').attributes('href')).toBe('/')
    })

    it('links to a custom route', () => {
        expect(factory({ to: '/dashboard' }).get('a').attributes('href')).toBe('/dashboard')
    })

    it('passes src and the default aria label as alt', () => {
        const img = factory().get('img')
        expect(img.attributes('src')).toBe('/logo.svg')
        expect(img.attributes('alt')).toBe('App logo')
    })

    it('uses a custom aria label', () => {
        expect(factory({ ariaLabel: 'Acme' }).get('img').attributes('alt')).toBe('Acme')
    })
})
