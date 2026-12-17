import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const MAX_AGE_MS = 24 * 60 * 60 * 1000
const cacheFile = (packageName) => join(tmpdir(), 'airui-plugin', `latest-${packageName.replace(/\W/g, '_')}.txt`)

const readFresh = (file) => {
    try {
        return Date.now() - statSync(file).mtimeMs < MAX_AGE_MS ? readFileSync(file, 'utf8').trim() : null
    } catch {
        return null
    }
}

// Latest published version of a package, cached for a day. Null when offline: it never throws.
export const getLatestVersion = async (packageName) => {
    const file = cacheFile(packageName)
    const cached = readFresh(file)
    if (cached) return cached

    try {
        const response = await fetch(`https://registry.npmjs.org/${packageName.replace('/', '%2F')}/latest`, {
            signal: AbortSignal.timeout(2000),
        })
        if (!response.ok) return null

        const { version } = await response.json()
        mkdirSync(join(tmpdir(), 'airui-plugin'), { recursive: true })
        writeFileSync(file, version)

        return version
    } catch {
        return null
    }
}
