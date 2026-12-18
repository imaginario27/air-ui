import { extractDesignTokens } from '@/server/mcp/utils/design-tokens'
import type { MinimarkNode } from '@/server/mcp/utils/extract-minimark-text'

const table = (type: string, items: unknown[]): MinimarkNode => [
    'design-token-table',
    { type, ':items': JSON.stringify(items) },
]

describe('extractDesignTokens', () => {
    const tokens = extractDesignTokens([
        ['h2', {}, 'Available design tokens'],
        ['h3', {}, 'Background colors'],
        table('background', [{ name: 'background-danger-bold', description: 'Strong danger background.' }]),
        ['h3', {}, 'Text colors'],
        table('text', [{ name: 'text-default' }]),
        ['h3', {}, 'Icon colors'],
        table('icon', [{ name: 'icon-default' }]),
        ['h3', {}, 'Border colors'],
        table('border', [{ name: 'border-default' }]),
        ['h3', {}, 'Radius'],
        table('radius', [{ name: 'button' }]),
        ['h3', {}, 'Opacity'],
        table('opacity', [{ name: 'disabled' }]),
        ['h3', {}, 'Spacing'],
        table('others', [{ name: 'column-gap', description: 'Default column gap spacing' }]),
    ])

    it.each([
        ['background-danger-bold', 'bg-background-danger-bold'],
        ['text-default', 'text-text-default'],
        ['icon-default', 'text-icon-default'],
        ['border-default', 'border-border-default'],
        ['button', 'rounded-button'],
        ['disabled', 'opacity-disabled'],
    ])('maps %s to the utility %s', (name, utility) => {
        expect(tokens.find((token) => token.name === name)?.utility).toBe(utility)
    })

    it('keeps the section, type and description, and no utility for other tokens', () => {
        expect(tokens[0]).toEqual({
            section: 'Background colors',
            type: 'background',
            name: 'background-danger-bold',
            utility: 'bg-background-danger-bold',
            description: 'Strong danger background.',
        })
        expect(tokens.at(-1)).toEqual({
            section: 'Spacing',
            type: 'others',
            name: 'column-gap',
            utility: null,
            description: 'Default column gap spacing',
        })
    })

    it('returns nothing for a page without tables', () => {
        expect(extractDesignTokens([['h2', {}, 'Intro']])).toEqual([])
    })
})
