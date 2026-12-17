import { scoreDoc, toSearchTerms } from '@/server/mcp/utils/score-doc'

describe('toSearchTerms', () => {
    it('splits on spaces and commas, lowercases and removes duplicates', () => {
        expect(toSearchTerms(' Primary  button, BUTTON ')).toEqual(['primary', 'button'])
    })
})

describe('scoreDoc', () => {
    const actionButton = {
        title: 'Action button',
        path: '/docs/components/action-button',
        description: 'Clickable button for actions and links.',
        body: 'Use the PRIMARY_BRAND_FILLED style for the main action.',
    }

    it('matches words that are not next to each other', () => {
        expect(scoreDoc(actionButton, toSearchTerms('primary button'))).toBeGreaterThan(0)
    })

    it('returns 0 when one of the words is missing', () => {
        expect(scoreDoc(actionButton, toSearchTerms('button calendar'))).toBe(0)
    })

    it('ranks title matches above body-only matches', () => {
        const mentionsButton = {
            title: 'Card',
            path: '/docs/components/card',
            description: '',
            body: 'Put a button in the footer.',
        }
        const terms = toSearchTerms('button')

        expect(scoreDoc(actionButton, terms)).toBeGreaterThan(scoreDoc(mentionsButton, terms))
    })

    it('handles missing fields', () => {
        expect(scoreDoc({ title: null, path: null, description: null }, ['button'])).toBe(0)
    })
})
