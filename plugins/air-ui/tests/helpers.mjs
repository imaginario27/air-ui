import { fileURLToPath } from 'node:url'

// The monorepo packages stand in for the packages a project would have in node_modules.
export const DS_ROOT = fileURLToPath(new URL('../../../packages/air-ui-ds', import.meta.url))
export const UTILS_ROOT = fileURLToPath(new URL('../../../packages/air-ui-utils', import.meta.url))

export const useMonorepoPackages = () => {
    process.env.AIRUI_DS_PATH = DS_ROOT
    process.env.AIRUI_UTILS_PATH = UTILS_ROOT
}
