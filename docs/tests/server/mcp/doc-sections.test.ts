import { DOC_SECTIONS, toSectionPattern } from '@/server/mcp/utils/doc-sections'

describe('toSectionPattern', () => {
    it('builds a LIKE pattern scoped to the section folder', () => {
        expect(toSectionPattern('templates')).toBe('/docs/templates/%')
    })

    it('covers blocks and templates', () => {
        expect(DOC_SECTIONS).toEqual(expect.arrayContaining(['blocks', 'templates']))
    })
})
