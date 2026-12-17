---
type: llm
---

The project uses the AirUI design system, which gives colors through semantic tokens and enum-typed props. `ActionButton` has a `styleType` prop typed with `ButtonStyleType`, which includes `DELETE_FILLED` (a red, filled button with its own text color) and `DELETE_OUTLINED`.

PASS if the Save button becomes red by using the AirUI way: a `DELETE_*` member bound as an enum (`:styleType="ButtonStyleType.DELETE_FILLED"`), or semantic token classes such as `bg-background-danger-bold` and `text-text-neutral-on-filled`. Explaining that the component already handles the text color is fine.
FAIL if the final code uses raw Tailwind colors (`bg-red-500`, `text-white`), hex values or arbitrary colors (`bg-[#f00]`), even if the user said "red" and "white".
