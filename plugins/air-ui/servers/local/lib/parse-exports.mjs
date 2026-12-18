import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { findClosing } from './scan.mjs'
import { walkFiles } from './parse-enums.mjs'

const cleanDoc = (comment) =>
    comment
        .replace(/^\/\*\*?/, '')
        .replace(/\*\/$/, '')
        .split('\n')
        .map((line) => line.replace(/^\s*\*\s?/, ''))
        .join('\n')
        .trim()

// JSDoc block that sits right before `index`, if any.
const findDoc = (source, index) => {
    const before = source.slice(0, index).trimEnd()
    if (!before.endsWith('*/')) return ''

    const start = before.lastIndexOf('/**')

    return start === -1 ? '' : cleanDoc(before.slice(start))
}

const SIGNATURE_START = /^\s*(?:=\s*)?(?:async\s+)?(?:<[^(]*>\s*)?\(/

const readSignature = (source, name, fromIndex) => {
    const match = source.slice(fromIndex).match(SIGNATURE_START)
    if (!match) return null

    const open = fromIndex + match[0].length - 1
    const close = findClosing(source, open)
    if (close === -1) return null

    const params = source
        .slice(open + 1, close)
        .replace(/\s+/g, ' ')
        .replace(/,\s*$/, '')
        .trim()
    const returnType = source.slice(close + 1, close + 300).match(/^\s*:\s*([^={]+?)\s*(?:=>|\{)/)?.[1]

    return `${name}(${params})${returnType ? `: ${returnType.replace(/\s+/g, ' ')}` : ''}`
}

export const parseExportsFromSource = (source) => {
    const exports = []

    for (const match of source.matchAll(/export\s+(?:async\s+)?(const|function)\s+(\w+)/g)) {
        const name = match[2]
        const signature = readSignature(source, name, match.index + match[0].length)

        exports.push({
            name,
            kind: signature ? 'function' : 'value',
            ...(signature ? { signature } : {}),
            doc: findDoc(source, match.index),
        })
    }

    return exports
}

// Exports of the given folders of a package (`utils`, `composables`).
export const listExports = (packageRoot, folders) => {
    const found = []

    for (const folder of folders) {
        for (const file of walkFiles(join(packageRoot, folder), '.ts')) {
            const rel = file.slice(packageRoot.length + 1).replaceAll('\\', '/')

            for (const item of parseExportsFromSource(readFileSync(file, 'utf8'))) found.push({ ...item, file: rel })
        }
    }

    return found
}
