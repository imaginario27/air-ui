// Hardcoded colors: raw Tailwind palette, white/black and arbitrary color values.
const PALETTE = [
    'slate', 'gray', 'zinc', 'neutral', 'stone', 'red', 'orange', 'amber', 'yellow', 'lime', 'green',
    'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
].join('|')

const UTILITIES =
    'bg|text|border|border-[trblxyse]|ring|ring-offset|outline|divide|fill|stroke|from|via|to|shadow|accent|caret|decoration|placeholder'

// bg-red-500, hover:text-gray-700/50, text-white, bg-black
const RAW_PALETTE_RE = new RegExp(
    `(?<![\\w-])(?:${UTILITIES})-(?:(?:${PALETTE})-\\d{2,3}|white|black)(?:\\/\\d+)?(?![\\w-])`,
    'g',
)

// bg-[#fff], text-[rgb(0,0,0)]
const ARBITRARY_COLOR_RE = /(?<![\w-])[a-z-]+-\[(?:#[0-9a-fA-F]{3,8}|rgba?\(|hsla?\(|oklch\()[^\]]*\]/g

const ADVICE =
    'Replace them with semantic tokens (bg-background-*, text-text-*, border-border-*, text-icon-*), for example ' +
    'text-white on a filled button -> text-text-neutral-on-filled, bg-red-600 -> bg-background-danger-bold. ' +
    'List the tokens with get_design_tokens (or get_doc_page("/docs/getting-started/theme/design-tokens")) from the airui MCP server. ' +
    'If no token fits, tell the user instead of keeping the raw color.'

export const checkColors = (text) => {
    const found = [...new Set([...(text.match(RAW_PALETTE_RE) ?? []), ...(text.match(ARBITRARY_COLOR_RE) ?? [])])]
    if (found.length === 0) return []

    const label = `hardcoded colors: ${found.join(', ')}`

    return [{ rule: 'colors', needles: found, label, message: `${label}. ${ADVICE}` }]
}
