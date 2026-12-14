import { mount } from '@vue/test-utils'
import HelpText from '~/components/forms/HelpText.vue'

describe('HelpText', () => {
    it('renders nothing without text or error', () => {
        expect(mount(HelpText).find('p').exists()).toBe(false)
    })

    it('renders the text with the subtle style', () => {
        const p = mount(HelpText, { props: { text: 'Hint' } }).get('p')
        expect(p.text()).toBe('Hint')
        expect(p.classes()).toContain('text-text-neutral-subtle')
    })

    it('prefers the error and switches to the error style', () => {
        const p = mount(HelpText, { props: { text: 'Hint', error: 'Required' } }).get('p')
        expect(p.text()).toBe('Required')
        expect(p.classes()).toContain('text-text-error')
        expect(p.classes()).not.toContain('text-text-neutral-subtle')
    })
})
