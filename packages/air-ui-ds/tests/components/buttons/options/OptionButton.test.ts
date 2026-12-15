import { mount } from '@vue/test-utils'
import OptionButton from '~/components/buttons/options/OptionButton.vue'

describe('OptionButton', () => {
    it('renders the text', () => {
        expect(mount(OptionButton, { props: { text: 'Monthly' } }).text()).toContain('Monthly')
    })

    it('emits click when enabled', async () => {
        const wrapper = mount(OptionButton, { props: { text: 'Monthly' } })
        await wrapper.get('button').trigger('click')
        expect(wrapper.emitted('click')).toHaveLength(1)
    })

    it('does not emit click when disabled', async () => {
        const wrapper = mount(OptionButton, { props: { text: 'Monthly', disabled: true } })
        await wrapper.get('button').trigger('click')
        expect(wrapper.emitted('click')).toBeUndefined()
    })
})
