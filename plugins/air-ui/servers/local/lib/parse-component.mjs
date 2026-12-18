import { readFileSync } from 'node:fs'
import { basename, join, relative } from 'node:path'
import { findClosing, splitKeyValue, splitTopLevel, stripComments } from './scan.mjs'
import { walkFiles } from './parse-enums.mjs'

const CONSTRUCTOR_TYPES = {
    String: 'string',
    Number: 'number',
    Boolean: 'boolean',
    Array: 'array',
    Object: 'object',
    Function: 'function',
    Symbol: 'symbol',
}

const toTypeName = (constructors) =>
    constructors
        .replace(/^\[|\]$/g, '')
        .split(',')
        .map((name) => CONSTRUCTOR_TYPES[name.trim()] ?? name.trim())
        .join(' | ')

const PROP_TYPE_MARKER = ' as PropType<'

const parseType = (text) => {
    const start = text.indexOf(PROP_TYPE_MARKER)
    if (start === -1 || !text.endsWith('>')) return toTypeName(text.trim())

    return text.slice(start + PROP_TYPE_MARKER.length, -1).trim()
}

// `"ColorAccent"` out of `ColorAccent | undefined`, `ColorAccent[]` is not an enum prop.
const asEnumName = (type, enums) => {
    const name = type.replace(/\|\s*(undefined|null)/g, '').trim()

    return enums.has(name) ? name : null
}

const parseProp = (name, value, enums) => {
    const prop = { name }

    // Shorthand: `icon: String as PropType<string>`
    if (!value.startsWith('{')) {
        prop.type = parseType(value)
        const enumName = asEnumName(prop.type, enums)
        if (enumName) attachEnum(prop, enumName, enums)

        return prop
    }

    const close = findClosing(value, 0)
    const fields = {}
    for (const entry of splitTopLevel(value.slice(1, close))) {
        const pair = splitKeyValue(entry)
        if (pair) fields[pair[0]] = pair[1]
    }

    if (fields.type) prop.type = parseType(fields.type)
    if (fields.default !== undefined) prop.default = fields.default.replace(/\s+/g, ' ')
    if (fields.required === 'true') prop.required = true

    const validatorEnum = fields.validator?.match(/Object\.values\(\s*(\w+)\s*\)/)?.[1]
    const enumName = asEnumName(prop.type ?? '', enums) ?? (enums.has(validatorEnum) ? validatorEnum : null)
    if (enumName) attachEnum(prop, enumName, enums)

    return prop
}

const attachEnum = (prop, enumName, enums) => {
    prop.enum = enumName
    prop.options = enums.get(enumName).members.map((member) => ({
        member: `${enumName}.${member.name}`,
        value: member.value,
    }))
}

const parseProps = (script, enums) => {
    const match = script.match(/defineProps\s*\(\s*\{/)
    if (!match) return []

    const open = match.index + match[0].length - 1
    const close = findClosing(script, open)
    if (close === -1) return []

    return splitTopLevel(script.slice(open + 1, close))
        .map(splitKeyValue)
        .filter(Boolean)
        .map(([name, value]) => parseProp(name, value, enums))
}

const namesFromRuntimeEmits = (inner) => {
    if (inner.startsWith('[')) return [...inner.matchAll(/['"]([^'"]+)['"]/g)].map((item) => item[1])
    if (!inner.startsWith('{')) return []

    return splitTopLevel(inner.slice(1, -1))
        .map(splitKeyValue)
        .filter(Boolean)
        .map((pair) => pair[0])
}

const namesFromTypeEmits = (typeText) => {
    const callSignatures = [...typeText.matchAll(/\be:\s*['"]([^'"]+)['"]/g)].map((item) => item[1])
    if (callSignatures.length) return callSignatures

    return [...typeText.matchAll(/(?:^|[{;,])\s*['"]?([\w:-]+)['"]?\s*:\s*\[/gm)].map((item) => item[1])
}

const parseEmits = (script) => {
    const match = script.match(/defineEmits\s*([(<])/)
    if (!match) return []

    const start = match.index + match[0].length - 1

    if (match[1] === '<') {
        const end = script.indexOf('>()', start)

        return [...new Set(namesFromTypeEmits(script.slice(start, end === -1 ? undefined : end)))]
    }

    const close = findClosing(script, start)

    return [...new Set(namesFromRuntimeEmits(script.slice(start + 1, close).trim()))]
}

const parseSlots = (template) => {
    const slots = new Map()

    for (const match of template.matchAll(/<slot\b([^>]*)>/g)) {
        const attrs = match[1]
        const dynamic = /\s:name\s*=/.test(attrs)
        const name = dynamic ? '(dynamic)' : (attrs.match(/\sname="([^"]+)"/)?.[1] ?? 'default')

        const scope = [...attrs.matchAll(/\s:([\w-]+)\s*=/g)].map((item) => item[1]).filter((key) => key !== 'name')
        const current = slots.get(name) ?? new Set()
        for (const key of scope) current.add(key)
        slots.set(name, current)
    }

    return [...slots].map(([name, scope]) => (scope.size ? { name, scope: [...scope] } : { name }))
}

export const parseComponentSource = (source, enums) => {
    const scriptStart = source.search(/<script\b/)
    const script = scriptStart === -1 ? '' : stripComments(source.slice(scriptStart))
    const template = scriptStart === -1 ? source : source.slice(0, scriptStart)

    return {
        props: parseProps(script, enums),
        emits: parseEmits(script),
        slots: parseSlots(template),
    }
}

// [{ name, category, file }] for every component of the package.
export const listComponents = (packageRoot) => {
    const dir = join(packageRoot, 'components')

    return walkFiles(dir, '.vue').map((file) => {
        const rel = relative(dir, file).replaceAll('\\', '/')

        return { name: basename(file, '.vue'), category: rel.split('/')[0], file: rel }
    })
}

export const findComponent = (packageRoot, query) => {
    const components = listComponents(packageRoot)
    const normalize = (value) => value.replace(/\.vue$/, '').replace(/[-_\s]/g, '').toLowerCase()
    const wanted = normalize(query)

    return components.find((item) => normalize(item.name) === wanted) ?? null
}

export const parseComponentFile = (packageRoot, component, enums) => {
    const source = readFileSync(join(packageRoot, 'components', component.file), 'utf8')

    return { name: component.name, source: `components/${component.file}`, ...parseComponentSource(source, enums) }
}
