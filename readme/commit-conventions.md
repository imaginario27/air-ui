# Commit conventions

The project enforces **Conventional Commits** with a mandatory scope. Husky runs commitlint on every commit, and invalid messages are rejected. The rules live in [.commitlintrc.json](../.commitlintrc.json).

## Format

```
<type>(<scope>): <subject>

- bullet per change
```

- Subject: imperative mood, lowercase, no trailing period.
- Body: one bullet per change. Every line, and the title, must be 100 characters or fewer.
- Wrap code identifiers (components, props, composables, file names, commands) in backticks.

```bash
feat(ds): add `ContextMenu` component
fix(utils): reject out-of-range dates in `formatLocalizedDate`
docs(docs): add `Tooltip` documentation page
chore(root): add `check:pack` verification
```

## Scopes

| Scope   | Use for                                                                                       |
| ------- | --------------------------------------------------------------------------------------------- |
| `ds`    | `packages/air-ui-ds` (`@imaginario27/air-ui-ds`)                                              |
| `utils` | `packages/air-ui-utils` (`@imaginario27/air-ui-utils`)                                        |
| `docs`  | The documentation site                                                                        |
| `root`  | Repository-wide changes: tooling, CI, dependencies, or a change that spans several workspaces |

## Types

`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `revert`.

`build` and `ci` are **not** allowed. Use `chore` for build, CI, tooling, packaging and dependency changes.

## Features and docs in separate commits

When a change adds, changes or removes a feature of `ds` or `utils`, make two commits:

1. The feature commit with code, types and tests: `feat(ds): …`.
2. The docs commit with the matching pages: `docs(docs): …`.

A change that only touches docs is a single `docs(docs)` commit.

## Validation examples

```bash
❌ git commit -m "add new feature"              # Missing type and scope
❌ git commit -m "feat: new feature"            # Missing scope
❌ git commit -m "feat(invalid): feature"       # Invalid scope
❌ git commit -m "ci(root): update workflow"    # `ci` is not an allowed type

✅ git commit -m "feat(ds): add new button"
✅ git commit -m "chore(root): update workflow"
```

## Why it matters

Release notes are generated from commit subjects and scopes (see [Release history](release-history.md)). A clear type and scope decide which section a change lands in, and whether it appears at all.
