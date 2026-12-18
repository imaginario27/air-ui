import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

export const PACKAGES = {
    ds: { name: '@imaginario27/air-ui-ds', envVar: 'AIRUI_DS_PATH' },
    utils: { name: '@imaginario27/air-ui-utils', envVar: 'AIRUI_UTILS_PATH' },
}

const readJson = (path) => {
    try {
        return JSON.parse(readFileSync(path, 'utf8'))
    } catch {
        return null
    }
}

// Nearest package.json going up from `startDir`.
export const findProjectPackageJson = (startDir) => {
    let dir = resolve(startDir)

    while (true) {
        const candidate = join(dir, 'package.json')
        if (existsSync(candidate)) return candidate

        const parent = dirname(dir)
        if (parent === dir) return null
        dir = parent
    }
}

// Where an AirUI package is installed for the project at `startDir`.
// AIRUI_DS_PATH / AIRUI_UTILS_PATH point straight to a package folder (used by the tests).
export const findPackage = (key, startDir = process.cwd()) => {
    const { name, envVar } = PACKAGES[key]
    const override = process.env[envVar]

    if (override) {
        const root = resolve(override)
        const pkg = readJson(join(root, 'package.json'))
        return pkg ? { key, name, root, version: pkg.version } : null
    }

    let dir = resolve(startDir)

    while (true) {
        const root = join(dir, 'node_modules', ...name.split('/'))
        const pkg = readJson(join(root, 'package.json'))
        if (pkg) return { key, name, root, version: pkg.version }

        const parent = dirname(dir)
        if (parent === dir) return null
        dir = parent
    }
}

// Version range of an AirUI package in the project's own package.json, if any.
export const getProjectRange = (key, startDir = process.cwd()) => {
    const path = findProjectPackageJson(startDir)
    const pkg = path ? readJson(path) : null
    const { name } = PACKAGES[key]

    return pkg?.dependencies?.[name] ?? pkg?.devDependencies?.[name] ?? null
}

export const usesAirUI = (startDir = process.cwd()) => Boolean(getProjectRange('ds', startDir) || findPackage('ds', startDir))

export const NOT_INSTALLED_MESSAGE =
    'AirUI is not installed in this project. Use the remote "airui" MCP server (search_docs, get_component_api) instead.'
