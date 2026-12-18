# AirUI plugin for Claude Code

Teaches Claude Code to build with the [AirUI design system](https://air-ui.netlify.app) in your Nuxt projects.

## Install

```bash
/plugin install air-ui --marketplace imaginario27/air-ui
```

Or add the marketplace first:

```bash
/plugin marketplace add imaginario27/air-ui
/plugin install air-ui@airui
```

Node.js is required (every Nuxt project has it). The plugin needs no `npm install`.

## What it includes

| Part | What it does |
|---|---|
| `airui` MCP server | Docs of the latest release: search, pages, component API with an example, design tokens. |
| `airui-local` MCP server | Reads the AirUI packages installed in your project, so props, enums, utils and changelog match your version. |
| `usage` skill | Rules for building UI with AirUI: existing components first, enum members instead of strings, semantic tokens, auto-imports. |
| `forms` skill | Forms with `Form`, the field components, `useForm` and the validators of `air-ui-utils`. |
| `migrate` skill | Converts hand-written UI to AirUI components. |
| `upgrade` skill | Reads the changelog between your version and the latest, and updates the packages. |
| `audit` skill | Reports hardcoded colors, enum strings, unnecessary imports, native elements and duplicated helpers. |
| `setup` skill | Installs AirUI in a Nuxt project and customizes the theme. |
| Session hook | Tells Claude which AirUI versions the project has installed. |
| Code check hook | After Claude writes a `.vue` file, flags hardcoded colors, enum strings and unnecessary imports. It never blocks. |

The hooks and the audit only act in projects that list `@imaginario27/air-ui-ds` in their `package.json`.

## Privacy

The plugin does not send your code anywhere. See the [privacy policy](https://air-ui.netlify.app/privacy) for the network requests it makes.

## Development

From the repository root: `npm run test:plugin` runs the tests and `claude plugin validate plugins/air-ui` validates the manifest.
