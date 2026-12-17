// Composition rules of AirUI components that only work with a fixed parent/child structure.
// Works on the template text of a .vue file (scripts and styles already blanked out, so line numbers hold).

const TAG_RE = /<(\/?)([A-Za-z][\w-]*)((?:\s+[^\s"'>=/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>/g
const VOID_ELEMENTS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])
// Wrappers that do not count as a layout level: `<template v-if>` and `<slot>`.
const TRANSPARENT = new Set(['template', 'slot', 'transition', 'transition-group', 'keep-alive'])

const toPascal = (name) => (/[-]/.test(name) ? name.replace(/(^|-)([a-z0-9])/g, (_, __, char) => char.toUpperCase()) : name)

// Parents whose direct children must be one of these components.
const ALLOWED_CHILDREN = {
    Section: { children: ['SectionHeader', 'SectionBody', 'SectionFooter'], hint: 'put the content inside <SectionBody>' },
    Card: { children: ['CardHeader', 'CardBody', 'CardFooter'], hint: 'put the content inside <CardBody>' },
}

const NOT_FORM_FIELDS = new Set(['DataField'])
const TABLE_TAGS = { table: 'Table', thead: 'TableHeader', tbody: 'TableBody', tr: 'TableRow', th: 'TableHeaderCell', td: 'TableCell' }

const blankComments = (text) => text.replace(/<!--[\s\S]*?-->/g, (block) => block.replace(/[^\n]/g, ' '))
const lineOf = (text, index) => text.slice(0, index).split('\n').length

export const checkArchitecture = (template, availableComponents = new Set()) => {
    const text = blankComments(template)
    const findings = []
    const report = (index, message) => findings.push({ rule: 'architecture', lines: [lineOf(text, index)], message })
    const has = (name) => availableComponents.has(name)

    const tags = [...text.matchAll(TAG_RE)].map((match) => ({
        closing: Boolean(match[1]),
        raw: match[2],
        name: toPascal(match[2]),
        selfClosing: Boolean(match[4]) || VOID_ELEMENTS.has(match[2].toLowerCase()),
        index: match.index,
    }))
    const usedNames = new Set(tags.filter((tag) => !tag.closing).map((tag) => tag.name))
    const usesForm = usedNames.has('Form')
    const stack = []

    for (const tag of tags) {
        if (tag.closing) {
            const position = stack.map((item) => item.name).lastIndexOf(tag.name)
            if (position !== -1) stack.length = position
            continue
        }

        const structural = stack.filter((item) => !TRANSPARENT.has(item.raw.toLowerCase()))
        const parent = structural.at(-1)
        const rule = parent && ALLOWED_CHILDREN[parent.name]

        // Direct children of Section / Card
        if (rule && !TRANSPARENT.has(tag.raw.toLowerCase()) && has(parent.name) && !rule.children.includes(tag.name)) {
            report(tag.index, `<${tag.raw}> is a direct child of <${parent.name}>: ${rule.hint} (${rule.children.join(', ')} are the only direct children).`)
        }

        // Form fields outside FormRow, in files that build a Form
        if (usesForm && /^[A-Z]\w*Field$/.test(tag.name) && !NOT_FORM_FIELDS.has(tag.name) && has(tag.name)) {
            const inRow = structural.some((item) => item.name === 'FormRow' || /^[A-Z]\w*Field$/.test(item.name))
            if (!inRow) report(tag.index, `<${tag.raw}> is not inside a <FormRow>: wrap the field in <FormRow> (fields never sit directly in <Form> or <FormFieldGroup>).`)
        }

        // Raw table markup where the Table components exist
        const replacement = TABLE_TAGS[tag.raw]
        if (replacement && has(replacement) && !structural.some((item) => item.name === 'Table' || TABLE_TAGS[item.raw])) {
            report(tag.index, `native <${tag.raw}>: use <${replacement}> inside <TableWrapper><Table>.`)
        }

        if (!tag.selfClosing) stack.push(tag)
    }

    // Table without its wrapper in the same file
    if (usedNames.has('Table') && !usedNames.has('TableWrapper') && has('TableWrapper')) {
        const tag = tags.find((item) => !item.closing && item.name === 'Table')
        report(tag.index, '<Table> without <TableWrapper> in this file: wrap it, together with its pagination, in <TableWrapper>.')
    }

    return findings
}
