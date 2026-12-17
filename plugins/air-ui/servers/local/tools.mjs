import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { compareVersions, fetchPublishedChangelog, parseChangelog, sectionsBetween } from './lib/changelog.mjs'
import { findComponent, listComponents, parseComponentFile } from './lib/parse-component.mjs'
import { parseEnums } from './lib/parse-enums.mjs'
import { listExports } from './lib/parse-exports.mjs'
import { findPackage, getProjectRange, NOT_INSTALLED_MESSAGE, PACKAGES } from './lib/resolve-package.mjs'

const MAX_CHANGELOG_CHARS = 20000

const requirePackage = (key, ctx) => {
    const installed = findPackage(key, ctx.cwd)
    if (!installed) throw new Error(NOT_INSTALLED_MESSAGE)

    return installed
}

const suggest = (names, query) => {
    const wanted = query.toLowerCase()

    return names.filter((name) => name.toLowerCase().includes(wanted)).slice(0, 10)
}

const getVersions = (_args, ctx) => {
    const result = {}

    for (const key of Object.keys(PACKAGES)) {
        const installed = findPackage(key, ctx.cwd)

        result[key] = {
            package: PACKAGES[key].name,
            installed: installed?.version ?? null,
            range: getProjectRange(key, ctx.cwd),
        }
    }

    if (!result.ds.installed) throw new Error(NOT_INSTALLED_MESSAGE)

    return result
}

const listInstalledComponents = ({ category }, ctx) => {
    const ds = requirePackage('ds', ctx)
    const components = listComponents(ds.root).filter((item) => !category || item.category === category)

    return {
        version: ds.version,
        categories: [...new Set(components.map((item) => item.category))],
        components: components.map(({ name, category: group }) => ({ name, category: group })),
    }
}

const getComponentApi = ({ component }, ctx) => {
    const ds = requirePackage('ds', ctx)
    const found = findComponent(ds.root, component)

    if (!found) {
        const names = listComponents(ds.root).map((item) => item.name)
        throw new Error(`No component named "${component}". Similar: ${suggest(names, component).join(', ') || 'none'}.`)
    }

    return { version: ds.version, ...parseComponentFile(ds.root, found, parseEnums(ds.root)) }
}

const getEnum = ({ name }, ctx) => {
    const ds = requirePackage('ds', ctx)
    const enums = parseEnums(ds.root)
    const found = enums.get(name) ?? [...enums.values()].find((item) => item.name.toLowerCase() === name.toLowerCase())

    if (!found) throw new Error(`No enum named "${name}". Similar: ${suggest([...enums.keys()], name).join(', ') || 'none'}.`)

    return {
        version: ds.version,
        enum: found.name,
        file: found.file,
        members: found.members.map((member) => ({ member: `${found.name}.${member.name}`, value: member.value })),
    }
}

const collectExports = (ctx) => {
    const found = []

    for (const [key, folders] of [
        ['ds', ['composables']],
        ['utils', ['utils', 'composables']],
    ]) {
        const installed = findPackage(key, ctx.cwd)
        if (installed) found.push(...listExports(installed.root, folders).map((item) => ({ package: PACKAGES[key].name, ...item })))
    }

    return found
}

const getUtil = ({ name }, ctx) => {
    requirePackage('ds', ctx)
    const all = collectExports(ctx)
    const exact = all.filter((item) => item.name === name)
    const matches = exact.length ? exact : all.filter((item) => item.name.toLowerCase() === name.toLowerCase())

    if (matches.length === 0) {
        throw new Error(`No util or composable named "${name}". Similar: ${suggest(all.map((item) => item.name), name).join(', ') || 'none'}.`)
    }

    return { matches }
}

const readLocalChangelog = (installed) => {
    const path = join(installed.root, 'CHANGELOG.md')

    return existsSync(path) ? readFileSync(path, 'utf8') : null
}

const getChangelog = async ({ package: key = 'ds', from, to }, ctx) => {
    if (!PACKAGES[key]) throw new Error('package must be "ds" or "utils".')

    const installed = requirePackage(key, ctx)
    const start = from ?? installed.version
    const wantsRemote = !to || to === 'latest' || compareVersions(to, installed.version) > 0

    let text = wantsRemote ? await fetchPublishedChangelog(PACKAGES[key].name, to ?? 'latest') : null
    const source = text ? 'published' : 'installed'
    text ??= readLocalChangelog(installed)
    if (!text) throw new Error('No CHANGELOG.md available.')

    const sections = sectionsBetween(parseChangelog(text), start, source === 'installed' ? (to ?? installed.version) : to)
    const note =
        wantsRemote && source === 'installed'
            ? 'Could not reach the published changelog (offline?). Only the installed changelog was read.'
            : undefined

    let used = 0
    const versions = []
    for (const section of sections) {
        used += section.body.length
        if (used > MAX_CHANGELOG_CHARS) {
            return { package: PACKAGES[key].name, from: start, source, note, truncated: true, versions }
        }
        versions.push(section)
    }

    return { package: PACKAGES[key].name, from: start, installed: installed.version, source, note, versions }
}

const stringArg = (description) => ({ type: 'string', description })

export const tools = [
    {
        name: 'get_installed_versions',
        description:
            'Versions of @imaginario27/air-ui-ds and air-ui-utils installed in this project (from node_modules) and the ranges in its package.json.',
        inputSchema: { type: 'object', properties: {} },
        handler: getVersions,
    },
    {
        name: 'list_installed_components',
        description: 'Components of the installed AirUI version, grouped by category. Use it to find out whether a component exists.',
        inputSchema: { type: 'object', properties: { category: stringArg('Optional category folder, e.g. "buttons".') } },
        handler: listInstalledComponents,
    },
    {
        name: 'get_installed_component_api',
        description:
            'API of a component in the INSTALLED AirUI version, read from node_modules: props (type, default, enum and the members to bind, e.g. ButtonStyleType.DELETE_FILLED), emits and slots. Prefer it over the docs when the project may use an older version.',
        inputSchema: {
            type: 'object',
            properties: { component: stringArg('Component name: "ActionButton" or "action-button".') },
            required: ['component'],
        },
        handler: getComponentApi,
    },
    {
        name: 'get_installed_enum',
        description: 'Members and values of an enum of the installed AirUI version, e.g. "ButtonStyleType".',
        inputSchema: { type: 'object', properties: { name: stringArg('Enum name.') }, required: ['name'] },
        handler: getEnum,
    },
    {
        name: 'get_installed_util',
        description:
            'Signature and JSDoc of a util or composable of the installed AirUI packages (e.g. "trimText", "useToast", "useForm").',
        inputSchema: { type: 'object', properties: { name: stringArg('Util or composable name.') }, required: ['name'] },
        handler: getUtil,
    },
    {
        name: 'get_changelog',
        description:
            'Changelog entries of an AirUI package after the installed version (or after "from"), up to the latest published version (or "to"). Use it before upgrading.',
        inputSchema: {
            type: 'object',
            properties: {
                package: { type: 'string', enum: ['ds', 'utils'], description: 'Package to read. Defaults to "ds".' },
                from: stringArg('Exclusive lower version. Defaults to the installed version.'),
                to: stringArg('Inclusive upper version, or "latest" (default).'),
            },
        },
        handler: getChangelog,
    },
]
