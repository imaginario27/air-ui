import { extractComponentApi, toEnumMember } from '@/server/mcp/utils/component-api'
import type { MinimarkNode } from '@/server/mcp/utils/extract-minimark-text'

const heading = (tag: string, text: string): MinimarkNode => [tag, {}, text]

const componentCode = (attrs: Record<string, unknown>): MinimarkNode => [
    'component-code',
    Object.fromEntries(
        Object.entries(attrs).map(([key, value]) => [
            key === 'srcDir' ? key : `:${key}`,
            key === 'srcDir' ? value : JSON.stringify(value),
        ]),
    ),
]

const propsTable = (rows: unknown[]): MinimarkNode => ['props-table', { ':props': JSON.stringify(rows) }]

const slotsTable = (rows: unknown[]): MinimarkNode => ['slots-table', { ':slots': JSON.stringify(rows) }]

describe('toEnumMember', () => {
    it.each([
        ['PRIMARY_BRAND_FILLED', 'PRIMARY_BRAND_FILLED'],
        ['None', 'NONE'],
        ['PRIMARY BRAND', 'PRIMARY_BRAND'],
        ['hover-focus', 'HOVER_FOCUS'],
        [' XL ', 'XL'],
    ])('normalizes %s to %s', (text, expected) => {
        expect(toEnumMember(text)).toBe(expected)
    })
})

describe('extractComponentApi', () => {
    it('attaches enums and enum members to the props of the main component', () => {
        const api = extractComponentApi([
            heading('h2', 'Component'),
            componentCode({
                srcDir: 'buttons/ActionButton.vue',
                enums: { styleType: 'ButtonStyleType' },
                items: {
                    styleType: [
                        { value: 'delete-filled', text: 'DELETE_FILLED' },
                        { value: 'neutral-outlined', text: 'NEUTRAL_OUTLINED' },
                    ],
                    type: [
                        { value: 'button', text: 'Button' },
                        { value: 'submit', text: 'Submit' },
                    ],
                },
                emits: { click: "() => console.log('click')" },
            }),
            heading('h2', 'Props'),
            propsTable([
                { name: 'styleType', default: 'ButtonStyleType.NEUTRAL_OUTLINED', type: 'ButtonStyleType' },
                { name: 'type', default: "'button'", type: "'button' | 'submit'" },
                { name: 'text', default: "'Button text'", type: 'string' },
            ]),
        ])

        expect(api.sources).toEqual(['buttons/ActionButton.vue'])
        expect(api.emits).toEqual(['click'])
        expect(api.props).toEqual([
            {
                name: 'styleType',
                default: 'ButtonStyleType.NEUTRAL_OUTLINED',
                type: 'ButtonStyleType',
                enum: 'ButtonStyleType',
                options: [
                    { member: 'ButtonStyleType.DELETE_FILLED', value: 'delete-filled' },
                    { member: 'ButtonStyleType.NEUTRAL_OUTLINED', value: 'neutral-outlined' },
                ],
            },
            { name: 'type', default: "'button'", type: "'button' | 'submit'", values: ['button', 'submit'] },
            { name: 'text', default: "'Button text'", type: 'string' },
        ])
    })

    it('labels sub-component tables with their heading and keeps their rows raw', () => {
        const api = extractComponentApi([
            componentCode({
                srcDir: 'cards/Card.vue',
                enums: { size: 'CardSize' },
                items: { size: [{ value: 'md', text: 'MD' }] },
            }),
            heading('h2', 'Props'),
            heading('h3', 'Card'),
            propsTable([{ name: 'size', type: 'CardSize' }]),
            heading('h3', 'Card footer'),
            propsTable([{ name: 'size', type: 'string' }]),
            heading('h2', 'Slots'),
            slotsTable([{ name: 'actions', description: 'Actions' }]),
        ])

        expect(api.props).toEqual([
            {
                component: 'Card',
                name: 'size',
                type: 'CardSize',
                enum: 'CardSize',
                options: [{ member: 'CardSize.MD', value: 'md' }],
            },
            { component: 'Card footer', name: 'size', type: 'string' },
        ])
        expect(api.slots).toEqual([{ name: 'actions', description: 'Actions' }])
    })

    it('returns empty lists for a page without API blocks', () => {
        expect(extractComponentApi([heading('h2', 'Introduction'), ['p', {}, 'Text']])).toEqual({
            sources: [],
            props: [],
            slots: [],
            emits: [],
        })
    })
})
