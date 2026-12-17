import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { describe, it } from 'node:test'
import { compareVersions, parseChangelog, sectionsBetween } from '../servers/local/lib/changelog.mjs'
import { parseExportsFromSource } from '../servers/local/lib/parse-exports.mjs'
import { parseEnumsFromSource } from '../servers/local/lib/parse-enums.mjs'
import { handleMessage } from '../servers/local/server.mjs'
import { useMonorepoPackages } from './helpers.mjs'

useMonorepoPackages()

const call = async (name, args = {}) => {
    const response = await handleMessage({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })
    const text = response.result.content[0].text

    return { isError: Boolean(response.result.isError), text, json: response.result.isError ? null : JSON.parse(text) }
}

describe('parseEnumsFromSource', () => {
    it('reads string, numeric and implicit members', () => {
        const [parsed] = parseEnumsFromSource(`export enum Mixed {\n    A = 'a', // note\n    B = "b",\n    C = 5,\n    D,\n}`)

        assert.deepEqual(parsed.members, [
            { name: 'A', value: 'a' },
            { name: 'B', value: 'b' },
            { name: 'C', value: 5 },
            { name: 'D', value: 6 },
        ])
    })
})

describe('parseExportsFromSource', () => {
    const exports = parseExportsFromSource(`
/**
 * Adds two numbers.
 * @param {number} a - First.
 */
export const add = (a: number, b: number = 1,): number => a + b

export function plain(x: string) {
    return x
}

export const limit = 10
`)

    it('reads signatures and JSDoc', () => {
        assert.equal(exports[0].signature, 'add(a: number, b: number = 1): number')
        assert.match(exports[0].doc, /Adds two numbers\./)
        assert.match(exports[0].doc, /@param \{number\} a/)
        assert.equal(exports[1].signature, 'plain(x: string)')
    })

    it('marks non-function exports as values', () => {
        assert.deepEqual(exports[2], { name: 'limit', kind: 'value', doc: '' })
    })
})

describe('changelog helpers', () => {
    const sections = parseChangelog(
        '# Changelog\r\n\r\n## 1.2.0 - 2026-02-01\r\n\r\n### Added\r\n\r\n1. new\r\n\r\n## 1.1.0 - 2026-01-01\r\n\r\nold\r\n\r\n## 1.0.0\r\n\r\nfirst',
    )

    it('splits sections and normalizes line breaks', () => {
        assert.deepEqual(
            sections.map((section) => [section.version, section.date]),
            [['1.2.0', '2026-02-01'], ['1.1.0', '2026-01-01'], ['1.0.0', null]],
        )
        assert.doesNotMatch(sections[0].body, /\r/)
    })

    it('compares versions numerically', () => {
        assert.ok(compareVersions('1.10.0', '1.9.0') > 0)
        assert.equal(compareVersions('2.0.0', '2.0.0'), 0)
    })

    it('selects versions after "from" up to "to", newest first', () => {
        assert.deepEqual(sectionsBetween(sections, '1.0.0', '1.2.0').map((section) => section.version), ['1.2.0', '1.1.0'])
        assert.deepEqual(sectionsBetween(sections, '1.1.0', '1.2.0').map((section) => section.version), ['1.2.0'])
        assert.deepEqual(sectionsBetween(sections, '1.2.0'), [])
    })
})

describe('local MCP server', () => {
    it('answers initialize and ignores notifications', async () => {
        const init = await handleMessage({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } })

        assert.equal(init.result.protocolVersion, '2025-06-18')
        assert.equal(init.result.serverInfo.name, 'airui-local')
        assert.equal(await handleMessage({ jsonrpc: '2.0', method: 'notifications/initialized' }), null)
    })

    it('lists its tools with input schemas', async () => {
        const { result } = await handleMessage({ jsonrpc: '2.0', id: 1, method: 'tools/list' })

        assert.deepEqual(result.tools.map((tool) => tool.name), [
            'get_installed_versions',
            'list_installed_components',
            'get_installed_component_api',
            'get_installed_enum',
            'get_installed_util',
            'get_changelog',
        ])
        assert.ok(result.tools.every((tool) => tool.inputSchema.type === 'object'))
    })

    it('rejects unknown methods', async () => {
        const response = await handleMessage({ jsonrpc: '2.0', id: 3, method: 'nope' })
        assert.equal(response.error.code, -32601)
    })

    it('reports the installed versions', async () => {
        const { json } = await call('get_installed_versions')

        assert.match(json.ds.installed, /^\d+\.\d+\.\d+/)
        assert.match(json.utils.installed, /^\d+\.\d+\.\d+/)
    })

    it('returns the component API with enum members to bind', async () => {
        const { json } = await call('get_installed_component_api', { component: 'ActionButton' })
        const styleType = json.props.find((prop) => prop.name === 'styleType')

        assert.equal(json.source, 'components/buttons/ActionButton.vue')
        assert.ok(styleType.options.some((option) => option.member === 'ButtonStyleType.DELETE_FILLED' && option.value === 'delete-filled'))
    })

    it('suggests similar names when a component does not exist', async () => {
        const { isError, text } = await call('get_installed_component_api', { component: 'Button' })

        assert.equal(isError, true)
        assert.match(text, /ActionButton/)
    })

    it('finds enums regardless of case and lists util signatures', async () => {
        const enumResult = await call('get_installed_enum', { name: 'buttonsize' })
        assert.equal(enumResult.json.enum, 'ButtonSize')

        const util = await call('get_installed_util', { name: 'trimText' })
        assert.match(util.json.matches[0].signature, /^trimText\(inputString: string/)
        assert.match(util.json.matches[0].doc, /Trims a string/)
    })

    it('reads the installed changelog without the network', async () => {
        const { json } = await call('get_changelog', { from: '1.38.0', to: '1.40.0' })

        assert.equal(json.source, 'installed')
        assert.ok(json.versions.length > 0)
        assert.ok(json.versions.every((section) => compareVersions(section.version, '1.38.0') > 0))
    })

    it('explains that AirUI is missing when it is not installed', async () => {
        const previous = { ds: process.env.AIRUI_DS_PATH, utils: process.env.AIRUI_UTILS_PATH }
        process.env.AIRUI_DS_PATH = fileURLToPath(new URL('./does-not-exist', import.meta.url))
        process.env.AIRUI_UTILS_PATH = process.env.AIRUI_DS_PATH

        const { isError, text } = await call('get_installed_versions')
        process.env.AIRUI_DS_PATH = previous.ds
        process.env.AIRUI_UTILS_PATH = previous.utils

        assert.equal(isError, true)
        assert.match(text, /remote "airui" MCP server/)
    })
})
