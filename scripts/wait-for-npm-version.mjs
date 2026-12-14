#!/usr/bin/env node

import { readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const packageName = process.argv[2]
const TIMEOUT_MS = Number(process.env.WAIT_TIMEOUT_MS) || 15 * 60 * 1000
const INITIAL_INTERVAL_MS = 5000
const MAX_INTERVAL_MS = 30000

if (!packageName) {
    console.error("Usage: wait-for-npm-version <package-name>")
    process.exit(1)
}

const wsName = packageName.split("/")[1]
const { version } = JSON.parse(
    readFileSync(path.join(repoRoot, "packages", wsName, "package.json"), "utf8"),
)

// Same endpoint rebuild-release-history reads (packument), so we wait for exactly what the next step needs.
// A fresh query string and no-cache headers avoid a cached "not found" (or stale packument) from the registry/CDN.
const packumentUrl = `https://registry.npmjs.org/${packageName.replace("/", "%2f")}`

const fetchOptions = {
    headers: { "cache-control": "no-cache", pragma: "no-cache" },
}

const isPublished = async () => {
    try {
        const response = await fetch(`${packumentUrl}?t=${Date.now()}`, {
            ...fetchOptions,
            signal: AbortSignal.timeout(15000),
        })

        if (!response.ok) return false

        const packument = await response.json()
        const tarball = packument.versions?.[version]?.dist?.tarball

        if (!tarball) return false

        // rebuild-release-history downloads the tarball, so make sure it is served too.
        const head = await fetch(tarball, {
            method: "HEAD",
            signal: AbortSignal.timeout(15000),
        })

        return head.ok
    } catch {
        return false
    }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const start = Date.now()
let interval = INITIAL_INTERVAL_MS

console.log(`⏳ Waiting for ${packageName}@${version} to appear on npm...`)

while (!(await isPublished())) {
    if (Date.now() - start > TIMEOUT_MS) {
        console.error(
            `❌ Timed out after ${Math.round(TIMEOUT_MS / 60000)} min waiting for ${packageName}@${version} on the npm registry.\n` +
                "   This does NOT mean the publish failed: `npm publish` already finished. The registry may just be slow.\n" +
                "   Check https://www.npmjs.com/package/" + packageName + " and, if the version is there, re-run the release with `resume` enabled (do not bump again).",
        )
        process.exit(1)
    }
    await sleep(interval)
    interval = Math.min(interval * 2, MAX_INTERVAL_MS)
}

console.log(`✅ ${packageName}@${version} is available on npm.`)
