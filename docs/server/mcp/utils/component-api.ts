import type { MinimarkNode } from './extract-minimark-text'

type Attrs = Record<string, unknown>

interface ItemOption {
    value: unknown
    text?: unknown
}

interface PropRow {
    name: string
    type?: string
    default?: string
    [key: string]: unknown
}

export interface ComponentApiProp extends PropRow {
    component?: string
    enum?: string
    options?: { member: string; value: unknown }[]
    values?: unknown[]
}

export interface ComponentApi {
    sources: string[]
    props: ComponentApiProp[]
    slots: Record<string, unknown>[]
    emits: string[]
    example?: string
}

const parseAttr = <T>(attrs: Attrs, key: string, fallback: T): T => {
    const value = attrs[`:${key}`] ?? attrs[key]
    if (value === undefined) return fallback
    if (typeof value !== 'string') return value as T
    try {
        return JSON.parse(value) as T
    } catch {
        return fallback
    }
}

const nodeText = (node: MinimarkNode): string =>
    typeof node === 'string'
        ? node
        : node
              .slice(2)
              .map((child) => nodeText(child as MinimarkNode))
              .join('')

// Docs write the enum member in `items[].text` ("PRIMARY_BRAND_FILLED"), with a few
// pages using "None" or "PRIMARY BRAND". Normalize to the enum member name.
export const toEnumMember = (text: unknown): string =>
    String(text)
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')

const MAX_EXAMPLE_PROPS = 8
const MAX_INLINE_EXAMPLE_LENGTH = 80

const unquote = (text: string | undefined) => text?.replace(/^['"]|['"]$/g, '')

// `name="value"` or `:name="..."` for a demo prop, or null when it is the default or not worth showing.
const toExampleAttribute = (name: string, value: unknown, prop?: ComponentApiProp): string | null => {
    if (value === null || value === undefined || value === '') return null

    const member = prop?.options?.find((option) => option.value === value)?.member
    if (member) return prop?.default === member ? null : `:${name}="${member}"`

    if (unquote(prop?.default) === String(value)) return null

    if (typeof value === 'string') return value.includes('"') ? null : `${name}="${value}"`
    if (typeof value === 'number') return `:${name}="${value}"`
    // A `false` only matters when the default is `true` (a `null` default means "not set")
    if (value === true || (value === false && unquote(prop?.default) === 'true')) return `:${name}="${value}"`

    return null
}

// Snippet with the props the docs demo sets to something other than their default,
// enum values bound to their members.
export const buildExample = (
    source: string | undefined,
    demoProps: Record<string, unknown>,
    props: ComponentApiProp[],
): string | undefined => {
    const tag = source
        ?.split('/')
        .pop()
        ?.replace(/\.vue$/, '')
    if (!tag) return undefined

    const byName = new Map<string, ComponentApiProp>()
    for (const prop of props) if (!prop.component && !byName.has(prop.name)) byName.set(prop.name, prop)

    const attributes = Object.entries(demoProps)
        .map(([name, value]) => toExampleAttribute(name, value, byName.get(name)))
        .filter((attribute): attribute is string => attribute !== null)
        .slice(0, MAX_EXAMPLE_PROPS)

    if (attributes.length === 0) return `<${tag} />`

    const inline = `<${tag} ${attributes.join(' ')} />`

    return inline.length <= MAX_INLINE_EXAMPLE_LENGTH
        ? inline
        : `<${tag}\n${attributes.map((attribute) => `    ${attribute}`).join('\n')}\n/>`
}

export const extractComponentApi = (nodes: MinimarkNode[]): ComponentApi => {
    const sources: string[] = []
    const enums: Record<string, string> = {}
    const items: Record<string, ItemOption[]> = {}
    const emits = new Set<string>()
    let demoProps: Record<string, unknown> | undefined
    const propTables: { component?: string; rows: PropRow[] }[] = []
    const slots: Record<string, unknown>[] = []

    let h2 = ''
    let h3 = ''

    const walk = (node: MinimarkNode) => {
        if (typeof node === 'string' || !Array.isArray(node)) return

        const [tag, attrs, ...children] = node

        if (tag === 'h2') {
            h2 = nodeText(node).trim()
            h3 = ''
            return
        }
        if (tag === 'h3') {
            h3 = nodeText(node).trim()
            return
        }

        const component = h2 === 'Props' || h2 === 'Slots' ? h3 || undefined : undefined

        if (tag === 'component-code') {
            if (typeof attrs.srcDir === 'string' && !sources.includes(attrs.srcDir)) sources.push(attrs.srcDir)
            for (const [prop, enumName] of Object.entries(parseAttr<Record<string, string>>(attrs, 'enums', {}))) {
                enums[prop] ??= enumName
            }
            for (const [prop, options] of Object.entries(parseAttr<Record<string, ItemOption[]>>(attrs, 'items', {}))) {
                if (Array.isArray(options)) items[prop] ??= options
            }
            for (const name of Object.keys(parseAttr<Record<string, unknown>>(attrs, 'emits', {}))) emits.add(name)
            demoProps ??= parseAttr<Record<string, unknown>>(attrs, 'props', {})
            return
        }

        if (tag === 'props-table') {
            propTables.push({ component, rows: parseAttr<PropRow[]>(attrs, 'props', []) })
            return
        }

        if (tag === 'slots-table') {
            for (const slot of parseAttr<Record<string, unknown>[]>(attrs, 'slots', [])) {
                slots.push(component ? { component, ...slot } : slot)
            }
            return
        }

        children.forEach((child) => walk(child as MinimarkNode))
    }

    nodes.forEach(walk)

    // `enums` and `items` describe the playground of the main component, so they are
    // only attached to the first props table. Sub-component tables keep their raw rows.
    const props = propTables.flatMap(({ component, rows }, tableIndex) =>
        rows.map((row): ComponentApiProp => {
            const prop: ComponentApiProp = component ? { component, ...row } : { ...row }
            if (tableIndex !== 0) return prop

            const enumName = enums[row.name]
            const options = items[row.name]

            if (enumName) {
                prop.enum = enumName
                if (options) {
                    prop.options = options.map((option) => ({
                        member: `${enumName}.${toEnumMember(option.text ?? option.value)}`,
                        value: option.value,
                    }))
                }
            } else if (options) {
                prop.values = options.map((option) => option.value)
            }

            return prop
        }),
    )

    const example = demoProps ? buildExample(sources[0], demoProps, props) : undefined

    return { sources, props, slots, emits: [...emits], ...(example ? { example } : {}) }
}
