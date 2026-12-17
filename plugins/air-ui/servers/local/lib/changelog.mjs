const SECTION = /^## (\d+\.\d+\.\d+[\w.-]*)(?: - (\S+))?[ \t]*$/gm

export const parseChangelog = (input) => {
    const text = input.replace(/\r\n/g, '\n')
    const matches = [...text.matchAll(SECTION)]

    return matches.map((match, index) => ({
        version: match[1],
        date: match[2] ?? null,
        body: text.slice(match.index + match[0].length, matches[index + 1]?.index ?? text.length).trim(),
    }))
}

const toParts = (version) => version.split(/[-+]/)[0].split('.').map(Number)

export const compareVersions = (a, b) => {
    const left = toParts(a)
    const right = toParts(b)

    for (let i = 0; i < Math.max(left.length, right.length); i++) {
        const diff = (left[i] ?? 0) - (right[i] ?? 0)
        if (diff !== 0) return diff
    }

    return 0
}

// Sections with `from` < version <= `to`, newest first.
export const sectionsBetween = (sections, from, to) =>
    sections
        .filter((section) => (!from || compareVersions(section.version, from) > 0) && (!to || compareVersions(section.version, to) <= 0))
        .sort((a, b) => compareVersions(b.version, a.version))

// Published changelog of a package. The installed copy stops at the installed version.
export const fetchPublishedChangelog = async (packageName, tag = 'latest') => {
    try {
        const response = await fetch(`https://unpkg.com/${packageName}@${tag}/CHANGELOG.md`, {
            signal: AbortSignal.timeout(5000),
        })

        return response.ok ? await response.text() : null
    } catch {
        return null
    }
}
