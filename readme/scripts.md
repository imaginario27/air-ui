# Scripts reference

Root `package.json` scripts and the files in [scripts/](../scripts/).

## Quality

| Command                             | What it does                                         |
| ----------------------------------- | ---------------------------------------------------- |
| `npm run preflight`                 | Type checks, tests and `check:pack`, as run by CI    |
| `npm run check:pack [-- ds\|utils]` | Verifies the contents of the packed tarballs         |
| `npm run check:thumbnails`          | Verifies a thumbnail exists for every component page |
| `npm run lint:all`                  | ESLint for `ds` and `docs`                           |
| `npm run format:check` / `format`   | Prettier check / write                               |

## Release (used by the workflow)

| Command                                             | What it does                                                                                                                  |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `npm run wait-for-npm-version -- <package-name>`    | Waits up to 15 minutes (`WAIT_TIMEOUT_MS` overrides it) for the version in `package.json` and its tarball to be served by npm |
| `npm run rebuild-release-history -- <package-name>` | Regenerates changelogs and release history (see [Release history](release-history.md))                                        |
| `npm run verify-release -- <package-name> <branch>` | Final gate: published, committed and pushed                                                                                   |

## Release (local, legacy)

| Command                                       | What it does                                      |
| --------------------------------------------- | ------------------------------------------------- |
| `npm run publish:ds:<patch\|minor\|major>`    | Full local pipeline for `air-ui-ds`               |
| `npm run publish:utils:<patch\|minor\|major>` | Full local pipeline for `air-ui-utils`            |
| `npm run finalize-release -- <package-name>`  | Interactive commit of the generated release files |

The local pipeline checks that git is clean, checks npm auth, type checks, runs `check:pack`, bumps, publishes without provenance, waits for the registry, rebuilds the history and finalizes the commit. See [Releasing](releasing.md) for why the workflow is preferred.

## Other helpers in `scripts/`

| File                           | Purpose                                                           |
| ------------------------------ | ----------------------------------------------------------------- |
| `check-git-clean.mjs`          | Fails if the working tree has uncommitted changes                 |
| `check-npm-auth.mjs`           | Fails if you are not logged in to npm                             |
| `check-single-area-commit.mjs` | Validates single-area commits                                     |
| `check-single-publish.mjs`     | Validates single-package publishes                                |
| `code-name-highlighter.mjs`    | Wraps code identifiers in backticks when generating release notes |
| `published-package-diff.mjs`   | Compares two published tarballs                                   |

## Changesets

`npm run changeset`, `npm run version-packages` and `npm run release` are kept for the Changesets flow. Releases do not use them: no changeset files are created.
