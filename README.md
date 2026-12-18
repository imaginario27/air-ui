# AirUI

**A lightweight, flexible component library for Nuxt — built with Tailwind CSS and TypeScript.**

AirUI was designed and built from scratch as a personal project to solve a real problem:
the lack of a production-ready, fully typed UI framework optimized for Nuxt with
first-class Figma integration and semantic theming.

It is currently in production use and under active development.

> Designed in Figma. Built in Nuxt. Maintained by [@imaginario27](https://github.com/imaginario27).

## Why AirUI?

Most UI libraries are framework-agnostic or React-first. AirUI is built specifically
for Nuxt — with auto-imported components, composables, and stores, zero config needed,
and a design token system that syncs directly from Figma via script.

- **Figma-first** — Design tokens sync from Figma to code without rebuilding
- **Nuxt-optimized** — Auto-imports, SSR-ready, zero config
- **Fully typed** — TypeScript API surface throughout
- **Semantic theming** — Light/dark mode with meaningful color names
- **i18n ready** — Internationalization built in from the start

## Packages

| Package                      | Description             | Registry                                                        |
| ---------------------------- | ----------------------- | --------------------------------------------------------------- |
| `@imaginario27/air-ui-ds`    | Component library       | [npm](https://www.npmjs.com/package/@imaginario27/air-ui-ds)    |
| `@imaginario27/air-ui-utils` | Utilities + composables | [npm](https://www.npmjs.com/package/@imaginario27/air-ui-utils) |

Each package has its own `CHANGELOG.md`. Versions are read from the registry and each `package.json`.

## Quick start

```bash
npm create air-ui-app@latest <project_name>
```

### Claude Code plugin

Use AirUI with Claude Code: documentation, the installed API of your version, usage rules and code checks.

```bash
/plugin install air-ui --marketplace imaginario27/air-ui
```

More in the [plugin README](plugins/air-ui/README.md).

📖 [Full documentation](https://air-ui.netlify.app) ·
🎨 [Figma design system](#) ·
📦 [npm](https://www.npmjs.com/package/@imaginario27/air-ui-ds)

---

## Repository guide

This README is the introduction and the index. Each topic lives in its own file under [readme/](readme/).

| Topic                                              | What you will find                                     |
| -------------------------------------------------- | ------------------------------------------------------ |
| [Project structure](readme/project-structure.md)   | Monorepo layout and workspaces                         |
| [Development](readme/development.md)               | Setup, dev servers, tests, type checks, preflight      |
| [Commit conventions](readme/commit-conventions.md) | Conventional Commits, scopes and types                 |
| [Contributing](readme/contributing.md)             | Branches, pull requests and the single merge to `main` |
| [Releasing](readme/releasing.md)                   | The release workflow, setup and recovery               |
| [Release history](readme/release-history.md)       | How changelogs are generated                           |
| [Scripts reference](readme/scripts.md)             | Root commands and `scripts/` helpers                   |

Architecture, guardrails and style rules for the code itself are in [guidelines/](guidelines/).

## In short: how a release works

1. Features are merged into `develop` through pull requests.
2. A maintainer runs **Actions → Release** on `develop`, choosing the package and the bump (`patch`, `minor`, `major`). The workflow publishes to npm with provenance, commits the version bump, regenerates the changelog and checks that everything was published, committed and pushed.
3. A single pull request `develop` → `main` is merged with a merge commit, which triggers one production build.

Details, one-time setup and what to do when a step fails: [Releasing](readme/releasing.md).

## License

This project is licensed under the [MIT License](./LICENSE).

## Links

- [Documentation](./docs)
- [Design System](./packages/air-ui-ds)
- [Utils](./packages/air-ui-utils)
