import type { AxeMatchers } from 'vitest-axe/matchers'

// vitest-axe only augments the legacy `Vi` namespace; Vitest 5 reads the `vitest` module.
declare module 'vitest' {
    interface Assertion<T = any> extends AxeMatchers {}
    interface AsymmetricMatchersContaining extends AxeMatchers {}
}
