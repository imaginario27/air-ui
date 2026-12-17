import type { MinimarkNode } from './extract-minimark-text'

export interface DesignToken {
    section: string
    type: string
    name: string
    // Tailwind utility to use in a class, null for token types without a fixed utility
    utility: string | null
    description?: string
}

// `design-token-table` items hold the token name without the Tailwind prefix: "background-danger-bold"
// is used as `bg-background-danger-bold`, "text-default" as `text-text-default`.
const UTILITY_PREFIX: Record<string, string> = {
    background: 'bg-',
    text: 'text-',
    border: 'border-',
    icon: 'text-',
    opacity: 'opacity-',
    radius: 'rounded-',
}

const nodeText = (node: MinimarkNode): string =>
    typeof node === 'string'
        ? node
        : node
              .slice(2)
              .map((child) => nodeText(child as MinimarkNode))
              .join('')

const parseItems = (value: unknown): { name: string; description?: string }[] => {
    if (Array.isArray(value)) return value
    if (typeof value !== 'string') return []

    try {
        return JSON.parse(value)
    } catch {
        return []
    }
}

export const extractDesignTokens = (nodes: MinimarkNode[]): DesignToken[] => {
    const tokens: DesignToken[] = []
    let section = ''

    const walk = (node: MinimarkNode) => {
        if (typeof node === 'string' || !Array.isArray(node)) return

        const [tag, attrs, ...children] = node

        if (tag === 'h3') {
            section = nodeText(node).trim()
            return
        }

        if (tag === 'design-token-table') {
            const type = typeof attrs.type === 'string' ? attrs.type : 'others'
            const prefix = UTILITY_PREFIX[type]

            for (const item of parseItems(attrs[':items'] ?? attrs.items)) {
                tokens.push({
                    section,
                    type,
                    name: item.name,
                    utility: prefix ? `${prefix}${item.name}` : null,
                    ...(item.description ? { description: item.description } : {}),
                })
            }
            return
        }

        children.forEach((child) => walk(child as MinimarkNode))
    }

    nodes.forEach(walk)

    return tokens
}
