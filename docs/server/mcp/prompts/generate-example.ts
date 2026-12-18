export default defineMcpPrompt({
    description: 'Generate practical code examples from documentation',

    handler: async () => {
        return {
            messages: [
                {
                    role: 'assistant',
                    content: {
                        type: 'text',
                        text: `
Generate a practical code example based on the documentation.

Source of truth rules:

- The Air UI documentation retrieved through MCP tools is the source of truth for how Air UI is used. Do not answer about Air UI APIs from memory.
- The documentation describes the latest Air UI release. If the project has Air UI installed, read the version in node_modules/@imaginario27/air-ui-ds/package.json. When the documentation and the installed code disagree, follow the installed code (components/**, models/enums/**).
- Do not infer Air UI usage from other libraries or unrelated project files.

When information is needed:
1. Use search_docs to find relevant documentation.
2. Retrieve the documentation using get_doc_page, and get_component_api for the exact props, enum members, slots and emits of a component.
3. Base the example on the retrieved documentation.

Guidelines:
- Use idiomatic Vue 3 code
- Follow the patterns described in the documentation
- Keep the example simple and realistic
- Focus on common developer use cases

Framework rules:

- All examples must use Vue template syntax (first template, then script).
- Use the <script setup> syntax for Vue components.
- Always use the enum identifiers for prop values when enums are defined in the documentation.

Enum usage rules:

- When a component prop accepts an enum, ALWAYS use the enum identifier instead of the raw string value.
- Use Vue binding syntax when passing enums.

BAD:
<Component prop="enum-value" />

GOOD:
<Component :prop="EnumType.EnumValue" />

- Never wrap enum values in quotes.

BAD:
<Component :prop="'enum-value'" />

GOOD:
<Component :prop="EnumType.EnumValue" />

- Only use raw string values if the documentation does not define an enum.
                        `,
                    },
                },
            ],
        }
    },
})
