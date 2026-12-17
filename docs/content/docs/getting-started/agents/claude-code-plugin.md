## What is the Claude Code plugin?

The Air UI plugin for [Claude Code](https://claude.com/claude-code) teaches Claude how to build with Air UI in your own Nuxt projects. One install gives Claude the documentation, the rules of the design system and a check that catches hardcoded colors.

It is meant for projects that use `@imaginario27/air-ui-ds` as a dependency. For other AI tools such as Cursor or Gemini CLI, use the [MCP server](/docs/getting-started/agents/mcp-server) or [LLMs.txt](/docs/getting-started/agents/llms-txt).

## What it includes

::generic-table
---
headers: ['Part', 'What it does']
codeColumns: ['part']
items:
  - part: "airui MCP server"
    what-it-does: "Connects Claude to the Air UI docs: search, full pages and the API of each component."

  - part: "usage skill"
    what-it-does: "Loads when Claude builds UI in your project. Claude looks for an existing Air UI component first, binds enum members instead of strings, uses semantic tokens only and relies on auto-imports."

  - part: "setup skill"
    what-it-does: "Loads when you ask Claude to install Air UI or change its theme. Claude follows the installation and theme pages of these docs step by step."

  - part: "Hardcoded colors check"
    what-it-does: "After Claude writes a .vue file, it flags raw Tailwind colors (bg-red-500, text-white) and arbitrary colors (bg-[#fff]) so Claude replaces them with design tokens."
---
::

<br>

The docs describe the latest release. When your project uses an older version of Air UI, the plugin tells Claude to follow the code installed in `node_modules`.

## Installation

### Quick install

Run this command in Claude Code:

```bash
/plugin install air-ui --marketplace imaginario27/air-ui
```

### Manual setup

Add the marketplace first, then install the plugin from it:

```bash
/plugin marketplace add imaginario27/air-ui
/plugin install air-ui@airui
```

### Share it with your team

To install the plugin for everyone who opens your project in Claude Code, add this to `.claude/settings.json` in your project and commit it:

```json
{
    "extraKnownMarketplaces": {
        "airui": {
            "source": {
                "source": "github",
                "repo": "imaginario27/air-ui"
            }
        }
    },
    "enabledPlugins": {
        "air-ui@airui": true
    }
}
```

::content-alert
---
props:
    title: "Important"
    description: "The plugin already includes the Air UI MCP server. If you added it before with claude mcp add, remove it with claude mcp remove airui so Claude does not get the same tools twice."
---
::

## Hardcoded colors check

The check runs only in projects whose `package.json` lists `@imaginario27/air-ui-ds`, and only on `.vue` files. It looks at the code Claude has just written, not at the rest of the file.

It never blocks a change. When it finds a raw color, Claude gets a message with the colors it found and the token families to use instead (`bg-background-*`, `text-text-*`, `border-border-*`, `text-icon-*`), and replaces them. When no token fits, Claude tells you instead of keeping the raw color.

The check needs Node.js, which every Nuxt project already has.

## Usage examples

After installing the plugin, try prompts like:

- "Add a delete button with an icon to this page"
- "Build a settings form with a name field, an email field and a save button"
- "Install Air UI in this Nuxt project"
- "Change the primary brand color to purple"
