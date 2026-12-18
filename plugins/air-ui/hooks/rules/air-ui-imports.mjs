// AirUI components, composables, enums and utils are auto-imported by the Nuxt layers.
const IMPORT_RE = /import\s+(?!type\b)([^;'"]*?)\s+from\s+['"](@imaginario27\/air-ui-(?:ds|utils)[^'"]*)['"]/g

export const checkAirUIImports = (text) =>
    [...text.matchAll(IMPORT_RE)].map((match) => ({
        rule: 'imports',
        needles: [match[0]],
        message:
            `import from '${match[2]}': AirUI components, composables, enums and utils are auto-imported, so remove ` +
            `"import ${match[1].replace(/\s+/g, ' ')}" and use the name directly.`,
    }))
