import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { listComponents, parseComponentFile } from '../../servers/local/lib/parse-component.mjs'
import { parseEnums } from '../../servers/local/lib/parse-enums.mjs'

export const normalizeName = (name) => name.replace(/[-_]/g, '').toLowerCase()

// { actionbutton: { styleType: { enum: 'ButtonStyleType', members: { 'delete-filled': 'ButtonStyleType.DELETE_FILLED' } } } }
export const buildEnumMap = (dsRoot) => {
    const enums = parseEnums(dsRoot)
    const map = {}

    for (const component of listComponents(dsRoot)) {
        const props = {}

        for (const prop of parseComponentFile(dsRoot, component, enums).props) {
            if (!prop.enum || !prop.options.every((option) => typeof option.value === 'string')) continue

            props[prop.name] = {
                enum: prop.enum,
                members: Object.fromEntries(prop.options.map((option) => [option.value, option.member])),
            }
        }

        if (Object.keys(props).length) map[normalizeName(component.name)] = props
    }

    return map
}

// The map only changes with the installed version, so it is cached in the temp folder.
export const getEnumMap = (dsRoot, version) => {
    const key = createHash('sha1').update(`${dsRoot}@${version}`).digest('hex').slice(0, 12)
    const file = join(tmpdir(), 'airui-plugin', `enum-map-${key}.json`)

    try {
        return JSON.parse(readFileSync(file, 'utf8'))
    } catch {
        const map = buildEnumMap(dsRoot)

        try {
            mkdirSync(join(tmpdir(), 'airui-plugin'), { recursive: true })
            writeFileSync(file, JSON.stringify(map))
        } catch {
            // The cache is an optimization only.
        }

        return map
    }
}
