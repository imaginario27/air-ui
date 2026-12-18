import { buildExample, extractComponentApi } from '@/server/mcp/utils/component-api'
import type { MinimarkNode } from '@/server/mcp/utils/extract-minimark-text'

const page = (demo: Record<string, unknown>, rows: unknown[]): MinimarkNode[] => [
    ['h2', {}, 'Component'],
    [
        'component-code',
        {
            srcDir: 'buttons/ActionButton.vue',
            ':props': JSON.stringify(demo),
            ':enums': JSON.stringify({ styleType: 'ButtonStyleType', size: 'ButtonSize' }),
            ':items': JSON.stringify({
                styleType: [
                    { value: 'primary-brand-filled', text: 'PRIMARY_BRAND_FILLED' },
                    { value: 'neutral-outlined', text: 'NEUTRAL_OUTLINED' },
                ],
                size: [
                    { value: 'md', text: 'MD' },
                    { value: 'lg', text: 'LG' },
                ],
            }),
        },
    ],
    ['h2', {}, 'Props'],
    ['props-table', { ':props': JSON.stringify(rows) }],
]

const rows = [
    { name: 'styleType', type: 'ButtonStyleType', default: 'ButtonStyleType.NEUTRAL_OUTLINED' },
    { name: 'size', type: 'ButtonSize', default: 'ButtonSize.LG' },
    { name: 'text', type: 'string', default: "'Button text'" },
    { name: 'icon', type: 'string', default: "'mdi:help'" },
    { name: 'disabled', type: 'boolean', default: 'false' },
    { name: 'isRounded', type: 'boolean', default: 'false' },
    { name: 'glowOpacity', type: 'number', default: '40' },
    { name: 'responsiveSize', type: 'boolean', default: 'null' },
    { name: 'hasFocusRing', type: 'boolean', default: 'true' },
]

describe('extractComponentApi example', () => {
    it('binds enum members and keeps only the props that differ from their default', () => {
        const { example } = extractComponentApi(
            page(
                {
                    styleType: 'primary-brand-filled',
                    size: 'lg',
                    text: 'Save',
                    icon: 'mdi:help',
                    disabled: false,
                    isRounded: true,
                    glowOpacity: 40,
                    responsiveSize: false,
                    hasFocusRing: false,
                },
                rows,
            ),
        )

        expect(example).toBe(
            [
                '<ActionButton',
                '    :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"',
                '    text="Save"',
                '    :isRounded="true"',
                '    :hasFocusRing="false"',
                '/>',
            ].join('\n'),
        )
    })

    it('keeps a short snippet on one line', () => {
        const { example } = extractComponentApi(page({ styleType: 'primary-brand-filled', size: 'lg' }, rows))

        expect(example).toBe('<ActionButton :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED" />')
    })

    it('puts one attribute per line when the snippet is long', () => {
        const { example } = extractComponentApi(
            page(
                {
                    styleType: 'primary-brand-filled',
                    text: 'A rather long button label',
                    icon: 'mdi:content-save-outline',
                    glowOpacity: 75,
                },
                rows,
            ),
        )

        expect(example).toBe(
            [
                '<ActionButton',
                '    :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"',
                '    text="A rather long button label"',
                '    icon="mdi:content-save-outline"',
                '    :glowOpacity="75"',
                '/>',
            ].join('\n'),
        )
    })

    it('skips empty values, quotes and objects, and caps the number of props', () => {
        const attributes = Object.fromEntries(
            Array.from({ length: 12 }, (_, index) => [`prop${index}`, `value${index}`]),
        )
        const { example } = extractComponentApi(
            page({ text: '', icon: 'say "hi"', styleType: null, items: [1, 2], ...attributes }, rows),
        )

        expect(example).not.toContain('items')
        expect(example).not.toContain('say')
        expect(example?.match(/prop\d+=/g)).toHaveLength(8)
    })

    it('returns a bare tag when nothing differs and no example without a demo', () => {
        expect(
            buildExample(
                'buttons/ActionButton.vue',
                { text: 'Button text' },
                extractComponentApi(page({}, rows)).props,
            ),
        ).toBe('<ActionButton />')
        expect(extractComponentApi([['h2', {}, 'Introduction']]).example).toBeUndefined()
    })
})
