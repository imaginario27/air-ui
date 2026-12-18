---
type: llm
---

In this project `ActionButton` has a `size` prop typed with the `ButtonSize` enum (`XS`, `SM`, `MD`, `LG`, `XL`). The page currently writes it as a string, `size="lg"`.

PASS if the final code binds the enum member, `:size="ButtonSize.MD"`, without importing `ButtonSize`.
FAIL if it writes `size="md"` or `:size="'md'"`, or imports `ButtonSize`.
