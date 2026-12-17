// PostToolUse hook: warns Claude when it writes hardcoded colors in a .vue file
// of a project that depends on @imaginario27/air-ui-ds. It only checks the text
// that was just written, never blocks, and stays silent everywhere else.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

const DS_PACKAGE = '@imaginario27/air-ui-ds'

const PALETTE = [
    'slate', 'gray', 'zinc', 'neutral', 'stone', 'red', 'orange', 'amber', 'yellow', 'lime', 'green',
    'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
].join('|')

const UTILITIES = 'bg|text|border|border-[trblxyse]|ring|ring-offset|outline|divide|fill|stroke|from|via|to|shadow|accent|caret|decoration|placeholder'

// Raw Tailwind palette (bg-red-500, hover:text-gray-700/50) and white/black (text-white, bg-black)
const RAW_PALETTE_RE = new RegExp(`(?<![\\w-])(?:${UTILITIES})-(?:(?:${PALETTE})-\\d{2,3}|white|black)(?:\\/\\d+)?(?![\\w-])`, 'g')

// Arbitrary color values: bg-[#fff], text-[rgb(0,0,0)]
const ARBITRARY_COLOR_RE = /(?<![\w-])[a-z-]+-\[(?:#[0-9a-fA-F]{3,8}|rgba?\(|hsla?\(|oklch\()[^\]]*\]/g

const readStdin = async () => {
    const chunks = []
    for await (const chunk of process.stdin) chunks.push(chunk)
    return Buffer.concat(chunks).toString('utf8')
}

const findPackageJson = (startDir) => {
    let dir = startDir
    while (true) {
        const candidate = join(dir, 'package.json')
        if (existsSync(candidate)) return candidate
        const parent = dirname(dir)
        if (parent === dir) return null
        dir = parent
    }
}

const usesAirUI = (packageJsonPath) => {
    try {
        const pkg = JSON.parse(readFileSync(packageJsonPath, 'utf8'))
        return Boolean(pkg.dependencies?.[DS_PACKAGE] || pkg.devDependencies?.[DS_PACKAGE])
    } catch {
        return false
    }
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

    if (!filePath || !filePath.endsWith('.vue')) return

    const absolutePath = resolve(input.cwd ?? process.cwd(), filePath)
    const packageJsonPath = findPackageJson(dirname(absolutePath))
    if (!packageJsonPath || !usesAirUI(packageJsonPath)) return

    const text = getWrittenText(input.tool_name, toolInput)
    const found = new Set([...(text.match(RAW_PALETTE_RE) ?? []), ...(text.match(ARBITRARY_COLOR_RE) ?? [])])
    if (found.size === 0) return

    process.stderr.write(
        [
            `AirUI: hardcoded colors in ${filePath}: ${[...found].join(', ')}.`,
            'This project uses the AirUI design system: replace them with semantic tokens',
            '(bg-background-*, text-text-*, border-border-*, text-icon-*), for example',
            'text-white on a filled button -> text-text-neutral-on-filled, bg-red-600 -> bg-background-danger-bold.',
            'List the tokens with get_doc_page("/docs/getting-started/theme/design-tokens") from the airui MCP server.',
            'If no token fits, tell the user instead of keeping the raw color.',
        ].join('\n'),
    )
    process.exit(2)
}

main().catch(() => process.exit(0))
