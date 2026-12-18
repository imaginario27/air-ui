import { z } from 'zod'
import { extractComponentApi } from '../utils/component-api'

// Accepts "ActionButton", "action-button" or "/docs/components/action-button"
const toComponentPath = (component: string) => {
    const trimmed = component.trim()
    if (trimmed.startsWith('/')) return trimmed

    const kebab = trimmed
        .replace(/\.vue$/, '')
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
        .toLowerCase()

    return `/docs/components/${kebab}`
}

export default defineMcpTool({
    name: 'get_component_api',
    description:
        'Get the API of a component as JSON: props (type, default, enum and the enum members to bind, e.g. ButtonStyleType.DELETE_FILLED), slots and emits. Accepts a component name ("ActionButton"), a kebab name ("action-button") or a docs path.',
    inputSchema: {
        component: z.string().min(1).max(200),
    },

    async handler(input: { component: string }) {
        const event = useEvent()
        const path = toComponentPath(input.component)

        const doc = await queryCollection(event, 'content')
            .path(path)
            .select('title', 'path', 'description', 'body')
            .first()

        const result = doc
            ? {
                  title: doc.title,
                  path: doc.path,
                  description: doc.description,
                  ...extractComponentApi(doc.body?.value ?? []),
              }
            : {
                  error: `No component page at ${path}. Sub-components are documented on their parent page: use search_docs to find it.`,
              }

        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(result, null, 2),
                },
            ],
        }
    },
})
