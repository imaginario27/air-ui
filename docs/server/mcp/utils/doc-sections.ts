export const DOC_SECTIONS = ['getting-started', 'components', 'blocks', 'templates', 'utils'] as const

export type DocSection = (typeof DOC_SECTIONS)[number]

// LIKE pattern matching every page inside a docs section
export const toSectionPattern = (section: DocSection) => `/docs/${section}/%`
