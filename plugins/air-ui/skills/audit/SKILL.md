---
name: audit
description: Audit a project that uses the AirUI design system and report what does not follow it: hardcoded colors, enum values written as strings, unnecessary imports, native buttons and inputs that AirUI replaces, components used outside their required structure, and helpers that air-ui-utils already provides. Use when the user asks to audit, review, check or clean up their UI against AirUI, or runs /air-ui:audit. Read-only until the user approves the fixes.
---

# Auditing a project against AirUI

## 1. Run the report

```bash
node "${CLAUDE_PLUGIN_ROOT}/bin/audit.mjs" "<project directory>"
```

If `${CLAUDE_PLUGIN_ROOT}` is not expanded, find the script with `find ~/.claude/plugins -path "*air-ui*/bin/audit.mjs"`. Use the project root as the directory (where its `package.json` is). Add `--json` when you need to process the result.

The script only reads `.vue` files and skips `node_modules`, `.nuxt`, `.output` and `dist`. If its notes say AirUI is not installed, tell the user: the enum check was skipped.

## 2. Read it by kind

| Rule | What it means | How to fix |
|---|---|---|
| `colors` | Raw Tailwind palette, `text-white`, `bg-black` or `bg-[#fff]` | Replace with a semantic token (`bg-background-*`, `text-text-*`, `border-border-*`, `text-icon-*`). Get the names with `get_design_tokens` from the `airui` MCP server. If no token fits, list it for the user instead of inventing one. |
| `enum-literals` | `styleType="delete-filled"` or `:size="'md'"` | Mechanical: bind the member the message gives (`:styleType="ButtonStyleType.DELETE_FILLED"`). |
| `imports` | `import ... from '@imaginario27/air-ui-ds/...'` | Mechanical: delete the import, the name is auto-imported. |
| `native-elements` | `<button>`, `<input>`, `<select>`, `<textarea>` | Needs judgement. Read the component with `get_installed_component_api` and check that it covers the use. Leave the native element when it is deliberate (a hidden file input, a custom widget). |
| `duplicated-helpers` | The file defines a function with the name of an `air-ui-utils` export | Check the signature with `get_installed_util`. Replace only when the behavior is the same. |
| `architecture` | A component used outside its required structure: content that is not `SectionBody`/`CardBody` directly inside `Section`/`Card`, a `*Field` outside `FormRow` in a file that builds a `Form`, raw `<table>`/`<tr>`/`<td>`, a `Table` without `TableWrapper` | Needs judgement. Wrap the content in the missing part (`SectionBody`, `CardBody`, `FormRow`, `TableWrapper`). The `Table` and `TableWrapper` check is per file: ignore it when the wrapper is in the parent component. |

## 3. Report and ask

Give the user a short summary: counts per rule, the files with most findings, and what you propose to change first. Group the proposal by kind, mechanical fixes first. **Do not edit anything until the user agrees**, then apply the approved fixes.

## 4. Check

After applying fixes, run the audit again and report what remains. Run the project's own typecheck or tests if it has them.
