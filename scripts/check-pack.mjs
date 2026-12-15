#!/usr/bin/env node

// Verifies what `npm publish` would ship for each package (`npm pack --dry-run`).
// Fails if a file that consumers rely on is missing, or if dev-only files leak in.
// Usage: node scripts/check-pack.mjs [ds|utils]   (no argument = both)

import { execFileSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, "..")

// `required`: paths (file or folder prefix ending in "/") consumers need.
// `forbidden`: patterns that must never be published.
const packages = {
    ds: {
        dir: "packages/air-ui-ds",
        required: [
            "package.json",
            "nuxt.config.ts",
            "scripts/theme-init.js",
            "scripts/generate-theme.ts",
            "scripts/update-ui-theme-colors.ts",
            "assets/css/main.css",
            "assets/css/defaults.css",
            "assets/css/theme/",
            "plugins/vue3-toastify.ts",
            "components/",
            "composables/",
            "models/",
        ],
        forbidden: [/^tests\//, /^eslint\.config\./, /^tsconfig/, /^vitest\.config\./, /^\.nuxt\//, /^node_modules\//],
    },
    utils: {
        dir: "packages/air-ui-utils",
        required: ["package.json", "nuxt.config.ts", "utils/", "composables/", "models/"],
        forbidden: [/^tests\//, /^tsconfig/, /^vitest\.config\./, /^\.nuxt\//, /^node_modules\//],
    },
}

const packedFiles = (dir) => {
    const output = execFileSync("npm", ["pack", "--dry-run", "--json"], {
        cwd: path.join(repoRoot, dir),
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
        shell: process.platform === "win32",
    })
    // npm >= 11 returns an object keyed by package name; older versions return an array
    const parsed = JSON.parse(output)
    const info = Array.isArray(parsed) ? parsed[0] : Object.values(parsed)[0]
    return info.files.map((file) => file.path)
}

const selected = process.argv[2] ? [process.argv[2]] : Object.keys(packages)
let failed = false

for (const key of selected) {
    const config = packages[key]
    if (!config) {
        console.error(`❌ Unknown package "${key}". Use: ${Object.keys(packages).join(", ")}`)
        process.exit(1)
    }

    const files = packedFiles(config.dir)
    const missing = config.required.filter((entry) =>
        entry.endsWith("/") ? !files.some((file) => file.startsWith(entry)) : !files.includes(entry),
    )
    const leaked = files.filter((file) => config.forbidden.some((pattern) => pattern.test(file)))

    if (missing.length || leaked.length) {
        failed = true
        console.error(`❌ ${config.dir}: published contents are wrong.`)
        if (missing.length) console.error(`   Missing (consumers need them): ${missing.join(", ")}`)
        if (leaked.length) console.error(`   Leaked (dev-only): ${leaked.join(", ")}`)
    } else {
        console.log(`✅ ${config.dir}: ${files.length} files, all required entries present.`)
    }
}

process.exit(failed ? 1 : 0)
