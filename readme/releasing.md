# Releasing

Releases are cut by the **Release** GitHub Actions workflow ([.github/workflows/release.yml](../.github/workflows/release.yml)). It replaces running `npm run publish:<pkg>:<bump>` from a laptop.

The workflow publishes with npm provenance (Sigstore attestation) through **Trusted Publishing (OIDC)**, so no long-lived `NPM_TOKEN` is stored in the repository.

## The flow in one picture

```
features merged into develop
        │
        ▼
Actions → Release  (branch: develop, package, bump)
        │   bump version → publish to npm → commit bump
        │   wait for registry → rebuild changelog → commit release files
        │   verify everything landed
        ▼
develop now holds: the code + the bump + the changelog
        │
        ▼
one pull request  develop → main  (merge commit, merged once)
        │
        ▼
one Netlify production build, with the new release data
```

## Why release from `develop`

- The bot pushes to **one** protected branch instead of two.
- `main` receives the code and the release commits in a **single merge**, so Netlify builds production once.
- The published docs site already contains the new changelog when it deploys.

Releasing from `main` also works. In that case a final step merges `main` back into `develop`, which costs extra Netlify builds on `main` (the bump and release commits), so it is not the recommended path.

## Launching a release

1. Open **Actions → Release → Run workflow**.
2. **Use workflow from:** `develop`.
3. **package:** `ds` or `utils`.
4. **bump:** `patch`, `minor` or `major`. This is chosen by you; the workflow does not infer it from commits.
5. Leave **resume** unchecked and run it.

From the terminal:

```bash
gh workflow run release.yml --ref develop -f package=ds -f bump=minor
```

Launching with `gh` does not change who pushes: the push always uses the token configured in the workflow.

### Choosing the bump

| Bump    | Use for                       | Example           |
| ------- | ----------------------------- | ----------------- |
| `patch` | Fixes                         | `1.4.2` → `1.4.3` |
| `minor` | Backwards-compatible features | `1.4.2` → `1.5.0` |
| `major` | Breaking changes              | `1.4.2` → `2.0.0` |

## What the workflow does

| Step                                  | What happens                                                                                          | If it fails                                                           |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Checkout                              | Checks out the chosen branch with `RELEASE_TOKEN`                                                     | Nothing happened yet. Fix the secret and run again.                   |
| Setup                                 | Node 22, `npm >= 11.5.1` (needed for Trusted Publishing), `npm ci`                                    | Nothing published. Run again.                                         |
| Check resume state                    | Only with `resume` (see below)                                                                        | Explained in the error message                                        |
| Bump version                          | `npm version <bump> --no-git-tag-version`                                                             | Nothing published. Run again.                                         |
| Publish with provenance               | `npm publish --access public --provenance`                                                            | Nothing published. Check the Trusted Publisher setup, then run again. |
| Commit and push version bump          | Commits `package.json` and the lockfile right after publishing, so the repository is never behind npm | The version **is** on npm. Use `resume`.                              |
| Wait for the version on the registry  | Polls npm for up to 15 minutes until the package and its tarball are served                           | The version **is** on npm. Use `resume`.                              |
| Rebuild changelog and release history | Regenerates `CHANGELOG.md`, `release-history.json` and `published-changes.json`                       | Use `resume`.                                                         |
| Commit and push release files         | Commits the generated files. Skips cleanly when there is nothing to commit                            | Use `resume`.                                                         |
| Verify release                        | See below                                                                                             | The run ends red                                                      |
| Sync back to develop                  | Only when released from `main`: merges `main` into `develop`                                          | Resolve the merge by hand                                             |

There is no typecheck or test step: the code was already checked by CI on the pull request that brought it into the branch.

### The final gate

The last check, [scripts/verify-release.mjs](../scripts/verify-release.mjs), fails the run unless all of this is true:

- The version is on the npm registry.
- The remote branch has the bumped `package.json`.
- The remote `CHANGELOG.md` has an entry for the version.
- The remote `release-history.json` lists it as the latest version.
- `HEAD` is contained in the remote branch (everything was pushed).
- The working tree is clean.

A green run therefore means: **published, committed and pushed**.

## When something fails

### Failed before "Publish with provenance"

Nothing reached npm. Fix the cause and run again with `resume` **unchecked**.

### Failed after "Publish with provenance"

The version is already on npm. Run again with **resume checked**, on the same branch, with the **same `bump`** you used before.

`resume` never publishes. It decides what to do from the branch and npm:

- The branch already has the published version: the bump was committed, so it continues from the registry wait.
- The branch is behind npm (the publish worked but the bump push failed): it redoes the bump with your `bump` value and only accepts it if it produces exactly the version npm has. Otherwise it stops with an error instead of releasing the wrong version.

Use `resume` only when the previous run failed **after** the publish step. If nothing was published, the branch and npm agree on the old version, and `resume` cannot tell the difference.

### Wait timeout

The 15-minute wait ending in an error does not mean the publish failed; the registry may just be slow. Check the package on npmjs.com and run with `resume`.

## One-time setup

### 1. Trusted Publisher, for each package on npmjs.com

Settings → Trusted Publisher → GitHub Actions, for both `@imaginario27/air-ui-ds` and `@imaginario27/air-ui-utils`:

| Field                | Value          |
| -------------------- | -------------- |
| Organization or user | `imaginario27` |
| Repository           | `air-ui`       |
| Workflow filename    | `release.yml`  |
| Environment name     | empty          |
| Allow `npm publish`  | checked        |
| Allow `npm dist-tag` | unchecked      |

Without it, publishing fails with `ENEEDAUTH`.

### 2. `RELEASE_TOKEN` secret

The default `GITHUB_TOKEN` cannot push to protected branches, and the bot cannot bypass the required status check. The workflow therefore pushes with a fine-grained personal access token owned by a repository admin, who is allowed to bypass branch protection.

1. GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token.
2. Resource owner: your user. Repository access: only `air-ui`.
3. Permissions: **Contents: Read and write**.
4. Set an expiration (maximum one year) and note the date.
5. In the repository: Settings → Secrets and variables → Actions → New repository secret, named `RELEASE_TOKEN`.

The token expires: renew it before the date, or the checkout step will fail at the start of every release. Release commits are authored by the workflow bot, but pushed with the token owner's permissions.

### 3. Branch protection

In Settings → Branches, the rule for `develop` (and `main`) must **not** enable _Do not allow bypassing the above settings_, so admins can bypass the pull request and status check requirements.

### 4. Netlify

In Site configuration → Build & deploy → Branches, deploy only the production branch (and previews for pull requests), so pushes to `develop` do not trigger builds.

## Legacy local flow

`npm run publish:<pkg>:<bump>` still exists ([scripts/publish.mjs](../scripts/publish.mjs)). It publishes from your machine with your own npm credentials and **without provenance**. Do not mix it with the workflow for the same release, as that can publish the same version twice. Prefer the workflow.
