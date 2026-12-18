import { z } from 'zod'
import { DOC_SECTIONS, toSectionPattern, type DocSection } from '../utils/doc-sections'

export default defineMcpTool({
    name: 'list_doc_pages',
    description:
        'List documentation pages, optionally limited to one section (components, blocks, templates, utils or getting-started).',
    inputSchema: {
        section: z.enum(DOC_SECTIONS).optional(),
    },

    async handler(input: { section?: DocSection }) {
        const event = useEvent()

        const query = queryCollection(event, 'content').select('title', 'path', 'description')
        const allDocs = await (
            input.section ? query.where('path', 'LIKE', toSectionPattern(input.section)) : query
        ).all()

        const results = allDocs.map((doc) => ({
            title: doc.title,
            path: doc.path,
            description: doc.description,
        }))

        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(results, null, 2),
                },
            ],
        }
    },
})
