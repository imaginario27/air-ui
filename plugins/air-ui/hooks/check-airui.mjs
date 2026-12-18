// PostToolUse hook: warns Claude when the .vue code it just wrote breaks the AirUI rules
// (hardcoded colors, enum values written as strings, unnecessary imports). It only looks
// at the text that was written, never blocks, and stays silent in projects without AirUI.
import { dirname, resolve } from 'node:path'
import { getProjectRange } from '../servers/local/lib/resolve-package.mjs'
import { analyzeText, loadEnumMap } from './lib/analyze.mjs'

const readStdin = async () => {
    const chunks = []
    for await (const chunk of process.stdin) chunks.push(chunk)

    return Buffer.concat(chunks).toString('utf8')
}

const getWrittenText = (toolName, toolInput) => {
    if (toolName === 'Write') return toolInput.content ?? ''
    if (toolName === 'Edit') return toolInput.new_string ?? ''
    if (toolName === 'MultiEdit') return (toolInput.edits ?? []).map((edit) => edit.new_string ?? '').join('\n')

    return ''
}

const main = async () => {
    const input = JSON.parse(await readStdin())
    const toolInput = input.tool_input ?? {}
    const filePath = toolInput.file_path

    if (!filePath?.endsWith('.vue')) return

    const projectDir = dirname(resolve(input.cwd ?? process.cwd(), filePath))
    if (!getProjectRange('ds', projectDir)) return

    const text = getWrittenText(input.tool_name, toolInput)
    const findings = analyzeText(text, { enumMap: loadEnumMap(projectDir) })
    if (findings.length === 0) return

    process.stderr.write(`AirUI: ${findings.length} issue(s) in ${filePath}:\n${findings.map((finding) => `- ${finding.message}`).join('\n')}\n`)
    process.exit(2)
}

main().catch(() => process.exit(0))
