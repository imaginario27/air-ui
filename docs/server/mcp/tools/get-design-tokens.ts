import { z } from 'zod'
import { extractDesignTokens } from '../utils/design-tokens'

const TOKENS_PATH = '/docs/getting-started/theme/design-tokens'

export default defineMcpTool({
    name: 'get_design_tokens',
    description:
        'List the design tokens of Air UI with the Tailwind utility to use (bg-background-danger-bold, text-text-default, border-border-default, text-icon-default, rounded-button, opacity-disabled). Filter by type and by a word in the name or description.',
    inputSchema: {
        type: z.enum(['background', 'text', 'border', 'icon', 'opacity', 'radius', 'others']).optional(),
        query: z.string().min(1).max(100).optional(),
    },

    async handler(input: { type?: string; query?: string }) {
        const event = useEvent()

        const doc = await queryCollection(event, 'content').path(TOKENS_PATH).select('body').first()

        const query = input.query?.toLowerCase()
        const tokens = extractDesignTokens(doc?.body?.value ?? []).filter(
            (token) =>
                (!input.type || token.type === input.type) &&
                (!query || `${token.name} ${token.description ?? ''}`.toLowerCase().includes(query)),
        )

        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(
                        tokens.length
                            ? tokens
                            : { error: 'No tokens match. Call without filters to list every token.' },
                        null,
                        2,
                    ),
                },
            ],
        }
    },
})
