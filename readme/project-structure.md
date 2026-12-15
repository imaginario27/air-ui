# Project structure

AirUI is an npm workspaces monorepo. The documentation site extends both packages as Nuxt layers, and `air-ui-ds` extends `air-ui-utils`.

```
air-ui/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                 # Preflight, lint, coverage and audit on every pull request
│   │   └── release.yml            # Manual release (npm provenance via Trusted Publishing)
│   └── dependabot.yml
├── docs/                          # Documentation site (Nuxt Content + MDC)
├── guidelines/                    # Architecture, guardrails and style guides
├── packages/
│   ├── air-ui-ds/                 # Design system component library
│   └── air-ui-utils/              # Utilities + composables
├── readme/                        # Blocks that make up this README
├── scripts/                       # Release and repository tooling (see scripts.md)
└── package.json                   # Root workspace configuration
```

## Workspaces

| Workspace               | Purpose                                            | Registry                                                        |
| ----------------------- | -------------------------------------------------- | --------------------------------------------------------------- |
| `packages/air-ui-ds`    | Vue 3 components, composables and design utilities | [npm](https://www.npmjs.com/package/@imaginario27/air-ui-ds)    |
| `packages/air-ui-utils` | Utility functions and helpers                      | [npm](https://www.npmjs.com/package/@imaginario27/air-ui-utils) |
| `docs`                  | Documentation site, not published                  | n/a                                                             |

Each package keeps its own changelog in `CHANGELOG.md`. Read package versions from each `package.json`; they are not repeated here so they cannot go stale.

## Further reading

- [guidelines/ARCHITECTURE.md](../guidelines/ARCHITECTURE.md)
- [guidelines/GUARDRAILS.md](../guidelines/GUARDRAILS.md)
- [guidelines/STYLE.md](../guidelines/STYLE.md)
