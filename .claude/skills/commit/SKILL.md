---
name: commit
description: Create a git commit for the AirUI repo following its husky/commitlint Conventional Commit rules. Use whenever the user asks to commit changes in this project.
---

# commit

Creates commits that satisfy this repo's husky + commitlint setup.

## Rules (must follow exactly)

1. **Title**: Conventional Commit with mandatory scope.
   - Format: `<type>(<scope>): <subject>`
   - **Allowed types (exhaustive, from `.commitlintrc.json` `type-enum`)**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `revert`. Any other type is rejected by commitlint.
   - **`build` and `ci` are NOT allowed.** Use `chore` for build, CI, tooling, packaging and dependency changes (e.g. `chore(root): …`).
   - **Allowed scopes (exhaustive, `scope-enum`)**: `ds`, `utils`, `docs`, `root`. The scope is mandatory (`scope-empty: never`).
   - If `.commitlintrc.json` changes, re-read it and update this list.
   - Subject: imperative mood, lowercase, no trailing period.
2. **Body**: a bulleted list — one `- ` item per change. Never a paragraph.
   - Each bullet: short, imperative, describes one concrete change.
   - **Every line of the body must be 100 characters or fewer** (commitlint `body-max-line-length`, backticks and the leading `- ` count). The title is also capped at 100 characters. Count the lines of the drafted message before showing it; if one is longer, shorten it or split it into two bullets. Do not wrap a bullet onto a second line.
3. **Never** add `Co-Authored-By` or any co-author trailer.
4. **Never** add tool-attribution lines (e.g. "Generated with Claude Code").
5. **Always show the full commit message to the user and wait for confirmation before running `git commit`.**
6. Pick the scope from the actual files touched:
   - `packages/air-ui-ds/**` → `ds`
   - `packages/air-ui-utils/**` → `utils`
   - `docs/**` → `docs`
   - Root configs / multi-workspace / tooling → `root`
   - If changes span multiple workspaces, use `root`.
7. **Inline code**: wrap code identifiers in backticks in the title and body bullets when it makes the message clearer — component, prop, slot, enum, composable and util names, file paths, CLI commands and flags (e.g. `` add `hasActionButtons` prop to `Alert` ``). The releases page renders backticked text as inline code.
   - Rule of thumb: if the word exists in the design system or utils, wrap it. That covers component, prop, slot, emit, enum (and its members like `NONE`), type, composable and util names, plus file names and paths and attributes such as `aria-label` or `v-model:error`.
   - Wrap only real identifiers or paths, not ordinary words, and keep each backticked span free of other backticks.
   - Existing commits can't be rewritten, so `scripts/code-name-highlighter.mjs` applies the same rule when the release history is generated.
   - Always commit through the quoted HEREDOC below (`<<'EOF'`) so the shell keeps backticks literal instead of running them.

8. **Split features and docs into two commits.** When a change modifies, adds or removes a feature of `ds` or `utils` (component, prop, slot, emit, composable, util, type, enum…), make two commits instead of one:
   - First the feature commit with its code, types and tests: `feat(ds): …` or `feat(utils): …` (or the `fix`, `refactor`… type that fits).
   - Then the docs commit with the matching pages under `docs/`: `docs(docs): …`.
   - Do it even when the feature was already staged together with its docs: unstage the docs and commit them second.
   - When a file mixes changes of different features (such as `useDSConfig.ts`), stage only the lines of the feature that is being committed.
   - A change that only touches docs is a single `docs(docs)` commit, and a change with no docs to update is a single feature commit.

## Procedure

1. Run `git status` and `git diff --staged` (and `git diff` if nothing is staged yet) to understand what will be committed.
2. If nothing is staged, ask the user whether to stage specific files or all changes. Never `git add -A` blindly when untracked files could contain secrets.
3. Draft the message following the rules above. If the change touches features and docs, draft two messages (rule 8).
4. Show the user the **exact** message you intend to use, formatted as it will appear, and ask for confirmation or edits.
5. On approval, commit using a HEREDOC so multi-line formatting is preserved:

   ```bash
   git commit -m "$(cat <<'EOF'
   feat(ds): add `ContextMenu` component

   - add `ContextMenu.vue` under `components/menus`
   - add `ContextMenuItem` enum + types
   - add unit tests for keyboard navigation
   EOF
   )"
   ```
6. Report the resulting commit hash via `git log -1 --oneline`.

## Examples

Good title + body:

```
fix(utils): handle null input in `toDate`

- guard `toDate` against `null`/`undefined`
- add regression test for empty string
```

Bad (do not produce):

- `update stuff` — no type/scope
- `feat: add thing` — missing scope
- `build(root): …` or `ci(root): …` — `build` and `ci` are not allowed types, use `chore`
- `feat(api): …` — `api` is not an allowed scope
- `feat(ds): Added Thing.` — past tense + trailing period
- Body as prose paragraph instead of bullets
- A body line (or the title) longer than 100 characters: commitlint rejects the commit
- Any `Co-Authored-By:` trailer
- Backticks around ordinary words (`` `fix` the `bug` ``) or an unclosed backtick
