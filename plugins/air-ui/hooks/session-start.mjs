// SessionStart hook: tells Claude which AirUI versions the project has installed, so it
// reads the installed API instead of assuming the latest docs. Silent without AirUI.
import { compareVersions } from '../servers/local/lib/changelog.mjs'
import { findPackage, getProjectRange, PACKAGES } from '../servers/local/lib/resolve-package.mjs'
import { getLatestVersion } from './lib/latest-version.mjs'

const readStdin = async () => {
    const chunks = []
    for await (const chunk of process.stdin) chunks.push(chunk)

    return Buffer.concat(chunks).toString('utf8')
}

const describePackage = async (key, cwd) => {
    const installed = findPackage(key, cwd)
    const range = getProjectRange(key, cwd)
    if (!installed && !range) return null

    if (!installed) return `${PACKAGES[key].name} is listed in package.json (${range}) but not installed: run the package manager's install.`

    const latest = await getLatestVersion(PACKAGES[key].name)
    const outdated = latest && compareVersions(latest, installed.version) > 0

    return `${PACKAGES[key].name} ${installed.version}${outdated ? ` (latest published: ${latest})` : ''}`
}

const main = async () => {
    const input = JSON.parse((await readStdin()) || '{}')
    const cwd = input.cwd ?? process.cwd()

    if (!getProjectRange('ds', cwd)) return

    const lines = (await Promise.all(Object.keys(PACKAGES).map((key) => describePackage(key, cwd)))).filter(Boolean)

    const context = [
        `This project uses the AirUI design system: ${lines.join('; ')}.`,
        'The airui MCP docs describe the latest release. For the props, enums and utils of the installed version, use the airui-local MCP tools',
        '(get_installed_component_api, get_installed_enum, get_installed_util, get_changelog). Follow the air-ui:usage skill when writing UI.',
    ].join(' ')

    process.stdout.write(`${JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: context } })}\n`)
}

main().catch(() => process.exit(0))
