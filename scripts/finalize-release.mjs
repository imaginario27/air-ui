#!/usr/bin/env node

import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import readline from "node:readline"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const repoRoot = path.resolve(__dirname, "..")

const packageName = process.argv[2]

if (!packageName) {
    console.error("Usage: finalize-release <package-name>")
    console.error("Example: finalize-release @imaginario27/air-ui-ds")
    process.exit(1)
}

const runGit = (args) => {
    return execFileSync("git", ["-C", repoRoot, ...args], {
        encoding: "utf8",
    }).trim()
}

const getPackageVersion = (pkgName) => {
    const wsName = pkgName.split("/")[1] // air-ui-ds o air-ui-utils
    const pkgJsonPath = path.join(repoRoot, "packages", wsName, "package.json")
    const pkgJson = JSON.parse(readFileSync(pkgJsonPath, "utf8"))
    return pkgJson.version
}

const getPackageScope = (pkgName) => {
    if (pkgName === "@imaginario27/air-ui-ds") return "ds"
    if (pkgName === "@imaginario27/air-ui-utils") return "utils"

    return "root"
}

const getReleaseFiles = (pkgName) => {
    const wsName = pkgName.split("/")[1]

    return [
        "package-lock.json",
        "docs/data/releases/release-history.json",
        "docs/data/releases/published-changes.json",
        path.join("packages", wsName, "package.json"),
        path.join("packages", wsName, "CHANGELOG.md"),
    ]
}

const askConfirmation = async (message) => {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    })

    return new Promise((resolve) => {
        rl.question(message, (answer) => {
            rl.close()
            resolve(answer.toLowerCase() === "y")
        })
    })
}

const RELEASES_HEADING = "Releases:"

// Adds (or replaces) a "<package> vX.Y.Z" bullet under a "Releases:" group in the
// body of the open PR for the current branch. Non-fatal: the release is already
// published and pushed, so any failure here (no PR, gh missing) only warns.
const updatePullRequestBody = (pkgName, version) => {
    try {
        const body = execFileSync("gh", ["pr", "view", "--json", "body", "--jq", ".body"], {
            cwd: repoRoot,
            encoding: "utf8",
            stdio: ["ignore", "pipe", "ignore"],
        }).replace(/\r\n/g, "\n").trimEnd()

        const bullet = `- ${pkgName} v${version}`
        const lines = body.split("\n")
        const existing = lines.findIndex((line) => line.startsWith(`- ${pkgName} v`))

        let nextBody
        if (existing !== -1) {
            lines[existing] = bullet
            nextBody = lines.join("\n")
        } else if (lines.includes(RELEASES_HEADING)) {
            nextBody = `${body}\n${bullet}`
        } else {
            nextBody = `${body}\n\n${RELEASES_HEADING}\n${bullet}`
        }

        execFileSync("gh", ["pr", "edit", "--body-file", "-"], {
            cwd: repoRoot,
            input: `${nextBody}\n`,
            stdio: ["pipe", "ignore", "inherit"],
        })

        console.log(`✅ PR description updated: ${pkgName} v${version}`)
    } catch {
        console.warn("⚠️  Could not update the PR description (no open PR for this branch, or gh unavailable).")
    }
}

const main = async () => {
    try {
        // Mostrar cambios pendientes
        const status = runGit(["status", "--short"])
        console.log("\n📝 Changes to commit:\n")
        console.log(status)

        const version = getPackageVersion(packageName)
        const scope = getPackageScope(packageName)
        const commitMessage = `chore(${scope}): release ${packageName} v${version}`
        const releaseFiles = getReleaseFiles(packageName)

        const history = JSON.parse(
            readFileSync(
                path.join(repoRoot, "docs/data/releases/release-history.json"),
                "utf8",
            ),
        )
        const historyVersion = history.packages.find(
            (pkg) => pkg.packageName === packageName,
        )?.latestVersion

        if (historyVersion !== version) {
            throw new Error(
                `release-history.json is stale (latest ${historyVersion}, expected ${version}). Run: npm run rebuild-release-history -- ${packageName}`,
            )
        }

        const proceed = await askConfirmation(
            `\n✅ Commit message: "${commitMessage}"\nProceed? (y/n): `
        )

        if (!proceed) {
            console.log("❌ Cancelled.")
            process.exit(0)
        }

        runGit(["add", "--", ...releaseFiles])
        runGit(["commit", "-m", commitMessage])

        console.log("✅ Changes committed successfully!")

        console.log("\n⬆️  Pushing to remote...")
        execFileSync("git", ["-C", repoRoot, "push"], { stdio: "inherit" })

        console.log("✅ Changes pushed successfully!")

        updatePullRequestBody(packageName, version)
    } catch (error) {
        console.error("Error:", error.message)
        process.exit(1)
    }
}

await main()
