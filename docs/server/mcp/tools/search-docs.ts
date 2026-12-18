import { z } from 'zod'
import { extractMinimarkText } from '../utils/extract-minimark-text'
import { DOC_SECTIONS, toSectionPattern, type DocSection } from '../utils/doc-sections'
import { scoreDoc, toSearchTerms } from '../utils/score-doc'

export default defineMcpTool({
    name: 'search_docs',
    description:
        'Search documentation pages by keywords. Every word must appear in the page; results are ranked by title and path matches first. Optionally limit to one section (components, blocks, templates, utils or getting-started).',
    inputSchema: {
        query: z.string().min(1).max(200),
        section: z.enum(DOC_SECTIONS).optional(),
    },

    async handler(input: { query: string; section?: DocSection }) {
        const event = useEvent()

        const query = queryCollection(event, 'content').select('title', 'path', 'description', 'body')
        const allDocs = await (
            input.section ? query.where('path', 'LIKE', toSectionPattern(input.section)) : query
        ).all()

        const terms = toSearchTerms(input.query)

        const results = allDocs
            .map((doc) => ({
                doc,
                score: scoreDoc(
                    {
                        title: doc.title,
                        path: doc.path,
                        description: doc.description,
                        body: doc.body?.value ? extractMinimarkText(doc.body.value) : '',
                    },
                    terms,
                ),
            }))
            .filter(({ score }) => score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 10)
            .map(({ doc }) => ({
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
