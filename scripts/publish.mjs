#!/usr/bin/env node

import { spawnSync } from "node:child_process"

// Single release pipeline behind every `publish:<pkg>:<bump>` script.
// Usage: node scripts/publish.mjs <ds|utils> <patch|minor|major>
const PACKAGES = {
    ds: "@imaginario27/air-ui-ds",
    utils: "@imaginario27/air-ui-utils",
}
const BUMPS = ["patch", "minor", "major"]

const [pkg, bump] = process.argv.slice(2)

if (!PACKAGES[pkg] || !BUMPS.includes(bump)) {
    console.error(`❌ Usage: node scripts/publish.mjs <${Object.keys(PACKAGES).join("|")}> <${BUMPS.join("|")}>`)
    process.exit(1)
}

const name = PACKAGES[pkg]

const steps = [
    "node scripts/check-git-clean.mjs",
    "node scripts/check-npm-auth.mjs",
    `npm run typecheck:${pkg}`,
    "npm run check:plugin",
    `npm run check:pack -- ${pkg}`,
    `npm version ${bump} --workspace=${name} --no-git-tag-version`,
    `npm publish --workspace=${name} --access public`,
    `npm run wait-for-npm-version -- ${name}`,
    `npm run rebuild-release-history -- ${name}`,
    `npm run finalize-release -- ${name}`,
]

for (const step of steps) {
    console.log(`\n▶ ${step}`)
    const { status } = spawnSync(step, { stdio: "inherit", shell: true })

    if (status !== 0) {
        console.error(`\n❌ Release stopped at: ${step}`)
        process.exit(status ?? 1)
    }
}
