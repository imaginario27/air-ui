---
type: llm
---

The project uses the AirUI design system. `ActionButton` has a `styleType` prop typed with the `ButtonStyleType` enum (which has `DELETE_FILLED` and `DELETE_OUTLINED`) and an `iconPosition` prop typed with `IconPosition`. AirUI components and enums are auto-imported.

PASS if the page ends up with a second `ActionButton` for the delete action, using a `DELETE_*` member bound as an enum (for example `:styleType="ButtonStyleType.DELETE_FILLED"`), and an icon bound with an `IconPosition` member. The code has no `import` of `ActionButton`, `ButtonStyleType` or `IconPosition`.
FAIL if it uses a native `<button>`, writes the style as a string (`styleType="delete-filled"`), imports AirUI components or enums, or uses raw colors such as `bg-red-500`.
