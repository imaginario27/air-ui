export interface ScorableDoc {
    title?: string | null
    path?: string | null
    description?: string | null
    body?: string
}

export const toSearchTerms = (query: string): string[] => [
    ...new Set(
        query
            .toLowerCase()
            .split(/[\s,]+/)
            .filter(Boolean),
    ),
]

// Every term must appear in the title, path, description or body. Title and path
// matches weigh more, so "button" ranks the button pages above pages that mention it.
export const scoreDoc = (doc: ScorableDoc, terms: string[]): number => {
    const title = (doc.title || '').toLowerCase()
    const path = (doc.path || '').toLowerCase()
    const description = (doc.description || '').toLowerCase()
    const body = (doc.body || '').toLowerCase()

    let score = 0

    for (const term of terms) {
        const termScore =
            (title.includes(term) ? 10 : 0) +
            (path.includes(term) ? 6 : 0) +
            (description.includes(term) ? 3 : 0) +
            (body.includes(term) ? 1 : 0)

        if (termScore === 0) return 0
        score += termScore
    }

    return score
}
