#!/usr/bin/env node
// Audits the .vue files of a project that uses AirUI. Usage: node audit.mjs [dir] [--json]. The default output is markdown.
// Reports hardcoded colors, enum values written as strings and unnecessary imports (the rules of the
// PostToolUse hook), plus informational checks: native form elements that AirUI replaces, helpers
// that air-ui-utils already exports and components used outside their required structure (Section,
// Card, Form, Table). It only reads files.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { analyzeText, loadEnumMap } from '../hooks/lib/analyze.mjs'
import { checkArchitecture } from '../servers/local/lib/architecture.mjs'
import { listComponents } from '../servers/local/lib/parse-component.mjs'
import { listExports } from '../servers/local/lib/parse-exports.mjs'
import { findPackage, getProjectRange } from '../servers/local/lib/resolve-package.mjs'

const SKIPPED_DIRS = new Set(['node_modules', '.nuxt', '.output', '.git', '.data', 'dist', 'coverage'])
const MAX_LINES_PER_FINDING = 5

// Native element -> AirUI components that can replace it (only those installed are suggested).
const NATIVE_REPLACEMENTS = {
    button: ['ActionButton', 'ActionIconButton'],
    textarea: ['TextareaField'],
    select: ['SelectField'],
    input: ['InputField'],
    'input:checkbox': ['CheckboxField'],
    'input:radio': ['RadioField'],
    'input:file': ['FileUploadField'],
}

const walkVueFiles = (dir) =>
    readdirSync(dir)
        .sort()
        .flatMap((entry) => {
            const path = join(dir, entry)
            if (statSync(path).isDirectory()) return SKIPPED_DIRS.has(entry) ? [] : walkVueFiles(path)

            return entry.endsWith('.vue') ? [path] : []
        })

const blankOut = (text, pattern) => text.replace(pattern, (block) => block.replace(/[^\n]/g, ' '))
const withoutScripts = (text) => blankOut(blankOut(text, /<script\b[\s\S]*?<\/script>/g), /<style\b[\s\S]*?<\/style>/g)
const onlyScripts = (text) => [...text.matchAll(/<script\b[\s\S]*?<\/script>/g)].map((match) => ({ text: match[0], offset: match.index }))

const lineOf = (text, index) => text.slice(0, index).split('\n').length

const linesOf = (text, needle) => {
    const lines = []
    let index = text.indexOf(needle)

    while (index !== -1 && lines.length < MAX_LINES_PER_FINDING) {
        lines.push(lineOf(text, index))
        index = text.indexOf(needle, index + needle.length)
    }

    return lines
}

const findNativeElements = (text, availableComponents) => {
    const template = withoutScripts(text)
    const findings = []

    for (const match of template.matchAll(/<(button|input|select|textarea)\b([^>]*)>/g)) {
        const type = match[1] === 'input' ? match[2].match(/\btype\s*=\s*["'](\w+)["']/)?.[1] : undefined
        const candidates = NATIVE_REPLACEMENTS[type ? `input:${type}` : match[1]] ?? NATIVE_REPLACEMENTS[match[1]]
        const available = candidates.filter((name) => availableComponents.has(name))
        if (available.length === 0) continue

        findings.push({
            rule: 'native-elements',
            lines: [lineOf(template, match.index)],
            message: `native <${match[1]}${type ? ` type="${type}"` : ''}>: consider ${available.map((name) => `<${name}>`).join(' or ')}.`,
        })
    }

    return findings
}

const findDuplicatedHelpers = (text, utils) => {
    const findings = []

    for (const block of onlyScripts(text)) {
        for (const match of block.text.matchAll(/\b(?:const|let|function)\s+(\w+)\b/g)) {
            const util = utils.get(match[1])
            if (!util) continue

            findings.push({
                rule: 'duplicated-helpers',
                lines: [lineOf(text, block.offset + match.index)],
                message: `defines "${match[1]}", which ${util.package} already exports (${util.file}): check get_installed_util("${match[1]}").`,
            })
        }
    }

    return findings
}

const audit = (root) => {
    const ds = findPackage('ds', root)
    const utilsPackage = findPackage('utils', root)
    const enumMap = loadEnumMap(root)
    const availableComponents = new Set(ds ? listComponents(ds.root).map((component) => component.name) : [])
    const utils = new Map(
        utilsPackage
            ? listExports(utilsPackage.root, ['utils'])
                  .filter((item) => item.kind === 'function' && item.name.length >= 5)
                  .map((item) => [item.name, { package: utilsPackage.name, file: item.file }])
            : [],
    )

    const files = []
    const vueFiles = walkVueFiles(root)

    for (const path of vueFiles) {
        const text = readFileSync(path, 'utf8').replaceAll('\r\n', '\n')

        const findings = [
            ...analyzeText(text, { enumMap }).map((finding) => ({
                rule: finding.rule,
                lines: [...new Set(finding.needles.flatMap((needle) => linesOf(text, needle)))].sort((a, b) => a - b),
                message: finding.label ?? finding.message,
            })),
            ...findNativeElements(text, availableComponents),
            ...checkArchitecture(withoutScripts(text), availableComponents),
            ...findDuplicatedHelpers(text, utils),
        ]

        if (findings.length) files.push({ file: relative(root, path).replaceAll('\\', '/'), findings })
    }

    const summary = {}
    for (const { findings } of files) for (const { rule } of findings) summary[rule] = (summary[rule] ?? 0) + 1

    return {
        root,
        installed: { ds: ds?.version ?? null, utils: utilsPackage?.version ?? null },
        declaredDependency: Boolean(getProjectRange('ds', root)),
        scanned: vueFiles.length,
        enumRuleSkipped: !enumMap,
        summary,
        files,
    }
}

// Tags such as <Card> would be read as HTML in markdown: show them as code.
const codeTags = (message) => message.replace(/<[^<>\n]+>/g, (tag) => `\`${tag}\``)

const toText = (report) => {
    const lines = [
        '# AirUI audit',
        '',
        `- **Project:** \`${report.root}\``,
        `- **air-ui-ds:** ${report.installed.ds ?? 'not installed'}`,
        `- **Scanned:** ${report.scanned} \`.vue\` files, ${report.files.length} with findings`,
    ]

    if (!report.declaredDependency) lines.push('', '> Note: `@imaginario27/air-ui-ds` is not a dependency of this project.')
    if (report.enumRuleSkipped) lines.push('', '> Note: AirUI is not installed, so enum values written as strings were not checked.')

    const counts = Object.entries(report.summary)
    if (counts.length === 0) return [...lines, '', 'No findings.'].join('\n')

    lines.push('', '## Summary', '', '| Rule | Findings |', '| --- | ---: |')
    for (const [rule, count] of counts) lines.push(`| \`${rule}\` | ${count} |`)

    lines.push('', '## Findings')
    for (const { file, findings } of report.files) {
        lines.push('', `### \`${file}\``, '')
        for (const finding of findings) {
            lines.push(`- **${finding.lines.map((line) => `L${line}`).join(', ')}** \`${finding.rule}\`: ${codeTags(finding.message)}`)
        }
    }

    return lines.join('\n')
}

const args = process.argv.slice(2)
const report = audit(resolve(args.find((arg) => !arg.startsWith('--')) ?? process.cwd()))

process.stdout.write(`${args.includes('--json') ? JSON.stringify(report, null, 2) : toText(report)}\n`)
