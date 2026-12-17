import { normalizeName } from '../lib/enum-map.mjs'

// <Tag a="x" :b="'y'">: tag name, then the raw attribute text. Quoted values may contain ">".
const TAG_RE = /<([A-Za-z][\w-]*)((?:\s+[^\s"'>=/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*\/?>/g
const ATTRIBUTE_RE = /([:@#]?[\w.:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g
const QUOTED_LITERAL_RE = /^\s*(['"`])([^'"`]*)\1\s*$/

const toCamelCase = (name) => name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())

// Attribute -> string literal value, or null when it is a real expression.
const literalValue = (attribute, value) => {
    if (!attribute.startsWith(':') && !attribute.startsWith('v-bind:')) return value

    return value.match(QUOTED_LITERAL_RE)?.[2] ?? null
}

// Enum props written with a string literal ("delete-filled") instead of the enum member.
export const checkEnumLiterals = (text, enumMap) => {
    const findings = []

    for (const tag of text.matchAll(TAG_RE)) {
        const props = enumMap[normalizeName(tag[1])]
        if (!props) continue

        for (const attr of tag[2].matchAll(ATTRIBUTE_RE)) {
            const name = toCamelCase(attr[1].replace(/^(?::|v-bind:)/, ''))
            const info = props[name]
            if (!info || attr[1].startsWith('@') || attr[1].startsWith('#')) continue

            const value = literalValue(attr[1], attr[2] ?? attr[3])
            const member = value === null ? undefined : info.members[value]
            if (!member) continue

            findings.push({
                rule: 'enum-literals',
                needles: [attr[0]],
                message: `<${tag[1]}> ${attr[0]}: bind the enum member instead, :${name}="${member}".`,
            })
        }
    }

    return findings
}
