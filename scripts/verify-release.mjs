#!/usr/bin/env node

// Final gate of the release workflow: fails unless the release is fully landed.
// Checks that the version is on npm, that the remote branch carries the bumped
// package.json, the changelog entry and the release history entry, that the
// release commit was pushed, and that the working tree is clean.
// Usage: node scripts/verify-release.mjs <package-name> <branch>

import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const [packageName, branch] = process.argv.slice(2)

if (!packageName || !branch) {
    console.error("Usage: verify-release <package-name> <branch>")
    process.exit(1)
}

const wsName = packageName.split("/")[1]
const pkgDir = `packages/${wsName}`

const git = (...args) =>
    execFileSync("git", ["-C", repoRoot, ...args], { encoding: "utf8" }).trim()

const { version } = JSON.parse(
    readFileSync(path.join(repoRoot, pkgDir, "package.json"), "utf8"),
)

const failures = []
const check = (label, ok, detail = "") => {
    console.log(`${ok ? "✅" : "❌"} ${label}${ok || !detail ? "" : ` (${detail})`}`)
    if (!ok) failures.push(label)
}

git("fetch", "origin", branch)
const remote = `origin/${branch}`

// 1. The version is on the npm registry.
try {
    const packumentUrl = `https://registry.npmjs.org/${packageName.replace("/", "%2f")}?t=${Date.now()}`
    const response = await fetch(packumentUrl, {
        headers: { "cache-control": "no-cache" },
        signal: AbortSignal.timeout(15000),
    })
    const packument = await response.json()
    check(`${packageName}@${version} is on npm`, Boolean(packument.versions?.[version]))
} catch (error) {
    check(`${packageName}@${version} is on npm`, false, error.message)
}

// 2. The remote branch carries the bumped version.
const remoteVersion = JSON.parse(git("show", `${remote}:${pkgDir}/package.json`)).version
check(`${remote} package.json is v${version}`, remoteVersion === version, `found v${remoteVersion}`)

// 3. The remote changelog documents this version.
const remoteChangelog = git("show", `${remote}:${pkgDir}/CHANGELOG.md`)
check(`${remote} CHANGELOG.md has a "${version}" entry`, remoteChangelog.includes(`## ${version} - `))

// 4. The remote release history lists this version as the latest.
const remoteHistory = JSON.parse(git("show", `${remote}:docs/data/releases/release-history.json`))
const latest = remoteHistory.packages?.find((pkg) => pkg.packageName === packageName)?.latestVersion
check(`${remote} release-history.json latest is v${version}`, latest === version, `found ${latest}`)

// 5. Everything committed locally was pushed.
let pushed = false
try {
    git("merge-base", "--is-ancestor", "HEAD", remote)
    pushed = true
} catch {
    pushed = false
}
check(`HEAD is contained in ${remote}`, pushed)

// 6. Nothing is left uncommitted.
const dirty = git("status", "--porcelain")
check("working tree is clean", dirty === "", dirty.replace(/\n/g, ", "))

if (failures.length) {
    console.error(`\n❌ Release of ${packageName}@${version} is NOT complete (${failures.length} check(s) failed).`)
    process.exit(1)
}

console.log(`\n✅ ${packageName}@${version}: published, committed and pushed.`)
