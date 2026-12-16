// Checkerboard shown under the colors that are not opaque. It is made of the theme tokens, so it follows light and dark.
const CHECKER_CLASS = [
    'bg-[repeating-conic-gradient(var(--color-background-neutral-subtle)_0%_25%,var(--color-background-container-surface)_0%_50%)]',
    'bg-[length:8px_8px]',
]

export const useColorPickerChecker = () => CHECKER_CLASS
