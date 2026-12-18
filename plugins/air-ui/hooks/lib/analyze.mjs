import { findPackage } from '../../servers/local/lib/resolve-package.mjs'
import { checkAirUIImports } from '../rules/air-ui-imports.mjs'
import { checkColors } from '../rules/colors.mjs'
import { checkEnumLiterals } from '../rules/enum-literals.mjs'
import { getEnumMap } from './enum-map.mjs'

// The prop -> enum map of the AirUI version installed for `startDir`, or null when it is not installed.
export const loadEnumMap = (startDir) => {
    const ds = findPackage('ds', startDir)

    return ds ? getEnumMap(ds.root, ds.version) : null
}

// Messages for every AirUI rule broken by `text`. Shared by the hook and the audit.
export const analyzeText = (text, { enumMap = null } = {}) => [
    ...checkColors(text),
    ...checkAirUIImports(text),
    ...(enumMap ? checkEnumLiterals(text, enumMap) : []),
]
