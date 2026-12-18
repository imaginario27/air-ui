// Small source scanners shared by the parsers. They understand strings, template
// literals and comments, which is all the AirUI sources need: no TypeScript parser,
// so the plugin stays free of dependencies.

const CLOSERS = { '{': '}', '[': ']', '(': ')' }

const skipString = (src, start) => {
    const quote = src[start]
    let i = start + 1

    while (i < src.length) {
        if (src[i] === '\\') {
            i += 2
            continue
        }
        if (src[i] === quote) return i + 1
        i++
    }

    return -1
}

// Index of the bracket that closes the one at `openIndex`, or -1.
export const findClosing = (src, openIndex) => {
    const stack = []
    let i = openIndex

    while (i < src.length) {
        const ch = src[i]
        const next = src[i + 1]

        if (ch === '/' && next === '/') {
            i = src.indexOf('\n', i)
            if (i === -1) return -1
            continue
        }
        if (ch === '/' && next === '*') {
            const end = src.indexOf('*/', i + 2)
            if (end === -1) return -1
            i = end + 2
            continue
        }
        if (ch === "'" || ch === '"' || ch === '`') {
            i = skipString(src, i)
            if (i === -1) return -1
            continue
        }

        if (CLOSERS[ch]) {
            stack.push(CLOSERS[ch])
        } else if (ch === ')' || ch === ']' || ch === '}') {
            if (stack.pop() !== ch) return -1
            if (stack.length === 0) return i
        }

        i++
    }

    return -1
}

// Removes // and /* */ comments, keeping strings untouched and line breaks in place.
export const stripComments = (src) => {
    let out = ''
    let i = 0

    while (i < src.length) {
        const ch = src[i]
        const next = src[i + 1]

        if (ch === '/' && next === '/') {
            const end = src.indexOf('\n', i)
            if (end === -1) break
            i = end
            continue
        }
        if (ch === '/' && next === '*') {
            const end = src.indexOf('*/', i + 2)
            if (end === -1) break
            out += src.slice(i, end + 2).replace(/[^\n]/g, ' ')
            i = end + 2
            continue
        }
        if (ch === "'" || ch === '"' || ch === '`') {
            const end = skipString(src, i)
            if (end === -1) {
                out += src.slice(i)
                break
            }
            out += src.slice(i, end)
            i = end
            continue
        }

        out += ch
        i++
    }

    return out
}

// Splits on commas that are not inside brackets, strings or generics (`PropType<A, B>`).
// Expects comment-free input.
export const splitTopLevel = (text) => {
    const parts = []
    let depth = 0
    let angle = 0
    let start = 0
    let i = 0

    while (i < text.length) {
        const ch = text[i]

        if (ch === "'" || ch === '"' || ch === '`') {
            const end = skipString(text, i)
            if (end === -1) break
            i = end
            continue
        }

        if (CLOSERS[ch]) depth++
        else if (ch === ')' || ch === ']' || ch === '}') depth--
        else if (ch === '<' && /[\w$]/.test(text[i - 1] ?? '')) angle++
        else if (ch === '>' && angle > 0 && text[i - 1] !== '=') angle--
        else if (ch === ',' && depth === 0 && angle === 0) {
            parts.push(text.slice(start, i))
            start = i + 1
        }

        i++
    }

    parts.push(text.slice(start))

    return parts.map((part) => part.trim()).filter(Boolean)
}

// `key: value` -> [key, value]. Returns null for shorthand members and spreads.
export const splitKeyValue = (entry) => {
    const match = entry.match(/^(?:([A-Za-z_$][\w$]*)|'([^']+)'|"([^"]+)")\s*:\s*([\s\S]*)$/)
    if (!match) return null

    return [match[1] ?? match[2] ?? match[3], match[4].trim()]
}
