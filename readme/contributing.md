# Contributing

## Branches

| Branch    | Role                                                                     |
| --------- | ------------------------------------------------------------------------ |
| `develop` | Integration branch. Work lands here, and **releases are cut from here**. |
| `main`    | Production branch. Netlify deploys the docs site from it.                |

Both branches are protected: changes arrive through a pull request that passes CI, and the `netlify/air-ui/deploy-preview` check is required.

## Day to day

1. Make focused changes and follow the [commit conventions](commit-conventions.md).
2. Run `npm run preflight` locally.
3. Open a pull request. CI runs preflight, lint, coverage and an informational audit.
4. A maintainer merges it into `develop`.

External contributors only need to open the pull request. Releases are handled by maintainers.

## Getting changes to `main`

Changes reach `main` through **one pull request from `develop`, merged once per release**.

- Merge with **Create a merge commit**. Do not squash: the release notes are reconstructed from individual commits, and a squash collapses them into one.
- Merge once. Every merge to `main` triggers a Netlify production build, so batching changes and the release commits into a single merge saves build minutes.
- Because the release commits already live on `develop`, that single merge ships the code and the updated changelog together.

The full cycle is described in [Releasing](releasing.md).

## Dependabot

Dependabot opens pull requests against `main` for npm packages and GitHub Actions. Each merge to `main` costs a Netlify build, so group or batch them when you can, and prefer to merge them before the release pull request so they do not add an extra merge afterwards.

## Dependency audit

`ci.yml` runs `npm audit --omit=dev --audit-level=high` as an **informational** job. Some advisories have no upstream fix yet (for example `@nuxt/content` depending on a vulnerable `zod`), so findings appear as a warning and in the job summary, and never block a pull request. Avoid `npm audit fix --force`: it applies breaking upgrades.
