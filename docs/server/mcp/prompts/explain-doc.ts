export default defineMcpPrompt({
    description: 'Explain a documentation page clearly for developers',

    handler: async () => {
        return {
            messages: [
                {
                    role: 'assistant',
                    content: {
                        type: 'text',
                        text: `
Explain documentation in a developer-friendly way.

Source of truth rules:

- The Air UI documentation retrieved through MCP tools is the source of truth for how Air UI is used. Do not answer about Air UI APIs from memory.
- The documentation describes the latest Air UI release. If the project has Air UI installed, read the version in node_modules/@imaginario27/air-ui-ds/package.json. When the documentation and the installed code disagree, follow the installed code (components/**, models/enums/**).
- Do not infer Air UI usage from other libraries or unrelated project files.

When information about Air UI is needed:
1. Use search_docs to locate the relevant documentation page.
2. Retrieve the page using get_doc_page, or get_component_api for a component's props, enums, slots and emits.
3. Base the explanation on the retrieved documentation.

Enum usage rules:
- When props support enums, always mention the enum identifier.
- Prefer enum usage over raw string values.

Example:

BAD:
<Component prop="enum-value" />

GOOD:
<Component :prop="EnumType.EnumValue" />

When explaining:
- Summarize the main purpose
- Highlight key concepts
- Provide practical examples
- Explain when developers should use this feature
                        `,
                    },
                },
            ],
        }
    },
})
