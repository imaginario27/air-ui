#!/usr/bin/env node
// Checks that the Claude Code plugin (plugins/air-ui) does not drift from the design system:
// 1. `claude plugin validate` passes, when the CLI is installed.
// 2. Everything the skills and hooks mention exists: enum members, color tokens, docs pages,
//    MCP tools, utils/composables and components.
// Runs before every release (see scripts/publish.mjs), so a release cannot leave the plugin stale.
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pluginRoot = join(root, 'plugins', 'air-ui')
const dsRoot = join(root, 'packages', 'air-ui-ds')
const utilsRoot = join(root, 'packages', 'air-ui-utils')

const { parseEnums } = await import(`file://${join(pluginRoot, 'servers/local/lib/parse-enums.mjs')}`)
const { listComponents } = await import(`file://${join(pluginRoot, 'servers/local/lib/parse-component.mjs')}`)
const { listExports } = await import(`file://${join(pluginRoot, 'servers/local/lib/parse-exports.mjs')}`)
const { tools: localTools } = await import(`file://${join(pluginRoot, 'servers/local/tools.mjs')}`)

const errors = []
const fail = (file, message) => errors.push(`${file.replace(`${root}\\`, '').replace(`${root}/`, '').replaceAll('\\', '/')}: ${message}`)

const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const path = join(dir, entry.name)

        return entry.isDirectory() ? walk(path) : [path]
    })

// Files that carry statements about the design system.
const sources = [
    ...walk(join(pluginRoot, 'skills')).filter((file) => file.endsWith('SKILL.md')),
    ...walk(join(pluginRoot, 'hooks')).filter((file) => file.endsWith('.mjs')),
    join(pluginRoot, 'README.md'),
]

// What exists
const enums = parseEnums(dsRoot)
const components = new Set(listComponents(dsRoot).map((component) => component.name))
const exportedNames = new Set([
    ...listExports(dsRoot, ['composables']).map((item) => item.name),
    ...listExports(utilsRoot, ['utils', 'composables']).map((item) => item.name),
])
// Members of the useForm API and options (validateFormFields, validateOn) are not exports of their own
const useFormSource = readFileSync(join(dsRoot, 'composables/useForm.ts'), 'utf8')
const themeCss = readFileSync(join(dsRoot, 'assets/css/main.css'), 'utf8')
const remoteTools = new Set(
    readdirSync(join(root, 'docs/server/mcp/tools')).flatMap((file) =>
        [...readFileSync(join(root, 'docs/server/mcp/tools', file), 'utf8').matchAll(/name:\s*'(\w+)'/g)].map((match) => match[1]),
    ),
)
const toolNames = new Set([...localTools.map((tool) => tool.name), ...remoteTools])

const NOT_ENUMS = new Set(['Object', 'Array', 'Number', 'String', 'JSON', 'Math', 'Date', 'Promise', 'Symbol', 'process'])

for (const file of sources) {
    const text = readFileSync(file, 'utf8')

    // Enum members: ButtonStyleType.DELETE_FILLED
    for (const [, name, member] of text.matchAll(/\b([A-Z][A-Za-z]+)\.([A-Z][A-Z0-9_]{1,})\b/g)) {
        if (NOT_ENUMS.has(name)) continue
        const found = enums.get(name)

        if (!found) fail(file, `enum "${name}" does not exist (${name}.${member})`)
        else if (!found.members.some((item) => item.name === member)) fail(file, `${name} has no member ${member}`)
    }

    // Color tokens: bg-background-danger-bold, text-text-default (patterns with * are skipped)
    for (const [token, name] of text.matchAll(/\b(?:bg|text|border)-((?:background|text|border|icon)-[a-z0-9]+(?:-[a-z0-9]+)*)\b/g)) {
        if (!themeCss.includes(`--color-${name}:`)) fail(file, `token "${token}" is not defined in main.css (--color-${name})`)
    }

    // Docs pages: /docs/components/action-button
    for (const [path] of text.matchAll(/\/docs\/[a-z0-9][a-z0-9/-]*[a-z0-9]/g)) {
        if (!existsSync(join(root, 'docs/content', `${path}.md`)) && !existsSync(join(root, 'docs/content', path, 'index.md'))) {
            fail(file, `docs page "${path}" does not exist`)
        }
    }

    // MCP tools: `get_installed_enum`, `search_docs`
    for (const [, name] of text.matchAll(/`((?:get|list|search)_[a-z_]+)(?:\(|`)/g)) {
        if (!toolNames.has(name)) fail(file, `MCP tool "${name}" does not exist`)
    }

    // Utils and composables: `useForm`, `validateEmail`
    for (const [, name] of text.matchAll(/`((?:use|validate)[A-Z]\w*)`/g)) {
        if (!exportedNames.has(name) && !new RegExp(`\\b${name}\\b`).test(useFormSource)) fail(file, `"${name}" is not exported by the design system or utils`)
    }

    // Components in code samples: <ActionButton ... />
    if (file.endsWith('SKILL.md')) {
        for (const [, name] of text.matchAll(/<([A-Z][A-Za-z]+)[\s/>]/g)) {
            if (name !== 'Name' && !components.has(name)) fail(file, `component <${name}> does not exist`)
        }
    }
}

// Manifest validation
const claude = spawnSync('claude --version', { encoding: 'utf8', shell: true })

if (claude.status === 0) {
    // The marketplace (repo root) has no plugin folder, so the directory profile only applies to the plugin
    for (const [target, extra] of [
        [pluginRoot, ['--profile', 'directory']],
        [root, []],
    ]) {
        const result = spawnSync(`claude plugin validate "${target}" ${extra.join(' ')}`, { encoding: 'utf8', shell: true })
        if (result.status !== 0) fail(target, `claude plugin validate failed:\n${(result.stdout + result.stderr).trim()}`)
    }
} else {
    console.warn('! claude CLI not found: skipped `claude plugin validate`')
}

if (errors.length) {
    console.error(`\n❌ The plugin is out of sync with the design system:\n${errors.map((error) => `  - ${error}`).join('\n')}\n`)
    process.exit(1)
}

console.log(`✔ Plugin checks passed (${sources.length} files, ${enums.size} enums, ${components.size} components, ${toolNames.size} tools)`)
