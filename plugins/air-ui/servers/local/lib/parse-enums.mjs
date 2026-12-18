import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { findClosing, splitTopLevel, stripComments } from './scan.mjs'

export const walkFiles = (dir, extension) => {
    const files = []

    let entries = []
    try {
        entries = readdirSync(dir)
    } catch {
        return files
    }

    for (const entry of entries.sort()) {
        const path = join(dir, entry)

        if (statSync(path).isDirectory()) files.push(...walkFiles(path, extension))
        else if (path.endsWith(extension)) files.push(path)
    }

    return files
}

const unquote = (value) => {
    const match = value.match(/^(['"`])([\s\S]*)\1$/)
    if (match) return match[2]

    return Number.isNaN(Number(value)) ? value : Number(value)
}

export const parseEnumsFromSource = (source) => {
    const clean = stripComments(source)
    const enums = []

    for (const match of clean.matchAll(/export\s+(?:const\s+)?enum\s+(\w+)\s*\{/g)) {
        const open = match.index + match[0].length - 1
        const close = findClosing(clean, open)
        if (close === -1) continue

        let next = 0
        const members = splitTopLevel(clean.slice(open + 1, close)).map((entry) => {
            const pair = entry.match(/^(\w+)\s*=\s*([\s\S]+)$/)
            const value = pair ? unquote(pair[2].trim()) : next
            if (typeof value === 'number') next = value + 1

            return { name: pair ? pair[1] : entry, value }
        })

        enums.push({ name: match[1], members })
    }

    return enums
}

// Map of enum name -> { name, members: [{ name, value }], file }
export const parseEnums = (packageRoot) => {
    const enums = new Map()
    const dir = join(packageRoot, 'models')

    for (const file of walkFiles(dir, '.ts')) {
        for (const parsed of parseEnumsFromSource(readFileSync(file, 'utf8'))) {
            enums.set(parsed.name, { ...parsed, file: file.slice(packageRoot.length + 1).replaceAll('\\', '/') })
        }
    }

    return enums
}
