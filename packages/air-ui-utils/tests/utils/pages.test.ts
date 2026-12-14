import { pageTitle } from '../../utils/pages'
import { PageTitleFormat } from '../../../air-ui-ds/models/enums/pages'

describe('pageTitle', () => {
    it('joins title and app name by default', () => {
        expect(pageTitle('Home', 'Air UI')).toBe('Home | Air UI')
    })

    it('returns only the title with the SIMPLE format', () => {
        expect(pageTitle('Home', 'Air UI', PageTitleFormat.SIMPLE)).toBe('Home')
    })

    it('has placeholder defaults', () => {
        expect(pageTitle()).toBe('Page title | App name')
    })
})
