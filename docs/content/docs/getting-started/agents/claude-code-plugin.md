## What is the Claude Code plugin?

The Air UI plugin for [Claude Code](https://claude.com/claude-code) teaches Claude how to build with Air UI in your own Nuxt projects. One install gives Claude the documentation, the exact API of the version your project has installed, the rules of the design system and checks that catch common mistakes.

It is meant for projects that use `@imaginario27/air-ui-ds` as a dependency. For other AI tools such as Cursor or Gemini CLI, use the [MCP server](/docs/getting-started/agents/mcp-server) or [LLMs.txt](/docs/getting-started/agents/llms-txt).

## What it includes

::generic-table
---
headers: ['Part', 'What it does']
codeColumns: ['part']
items:
  - part: "airui MCP server"
    what-it-does: "Connects Claude to the Air UI docs of the latest release: search, full pages, the API of each component with an example, and the design tokens."

  - part: "airui-local MCP server"
    what-it-does: "Reads the Air UI packages installed in your project, so props, enums, utils and the changelog match the version you use. It runs on your computer and needs no install."

  - part: "usage skill"
    what-it-does: "Loads when Claude builds UI in your project. Claude looks for an existing Air UI component first, binds enum members instead of strings, uses semantic tokens only and relies on auto-imports."

  - part: "forms skill"
    what-it-does: "Loads when Claude builds a form. It uses the Form and field components, useForm and the validators of Air UI utils."

  - part: "migrate skill"
    what-it-does: "Converts hand-written UI, or UI from another library, into Air UI components."

  - part: "upgrade skill"
    what-it-does: "Reads the changelog between your installed version and the latest, shows what affects your code and updates the packages once you approve."

  - part: "audit skill"
    what-it-does: "Reports what does not follow Air UI in your project. Run it with /air-ui:audit."

  - part: "setup skill"
    what-it-does: "Loads when you ask Claude to install Air UI or change its theme. Claude follows the installation and theme pages of these docs step by step."

  - part: "Session hook"
    what-it-does: "At the start of a session, tells Claude which Air UI versions your project has installed and whether a newer one exists."

  - part: "Code check hook"
    what-it-does: "After Claude writes a .vue file, flags hardcoded colors, enum values written as strings and unnecessary imports so Claude fixes them."
---
::

<br>

## Installed version and latest docs

The documentation describes the latest release, but your project may use an older one. The two MCP servers cover both cases: the `airui-local` server answers from the code in your `node_modules`, and the `airui` server answers from these docs. When they disagree, the installed version wins.

The local server needs Node.js, which every Nuxt project already has, and works offline. Only the changelog of newer versions needs a network connection.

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

## Code checks

The code check hook runs only in projects whose `package.json` lists `@imaginario27/air-ui-ds`, and only on `.vue` files. It looks at the code Claude has just written, not at the rest of the file. It never blocks a change: Claude gets a message with what it found and how to fix it, and applies the fix.

::generic-table
---
headers: ['Check', 'Example', 'Fix']
codeColumns: ['example']
items:
  - check: "Hardcoded colors"
    example: "bg-red-500, text-white, bg-[#fff]"
    fix: "Use a semantic token such as bg-background-danger-bold. When no token fits, Claude tells you instead of keeping the raw color."

  - check: "Enum values as strings"
    example: "styleType=\"delete-filled\""
    fix: "Bind the enum member: :styleType=\"ButtonStyleType.DELETE_FILLED\"."

  - check: "Unnecessary imports"
    example: "import ... from '@imaginario27/air-ui-ds/...'"
    fix: "Remove the import: components, composables, enums and utils are auto-imported."
---
::

<br>

## Audit your project

Run `/air-ui:audit`, or ask Claude to audit your project against Air UI. It lists the findings by file and line:

- the three checks above, across every `.vue` file;
- native `<button>`, `<input>`, `<select>` and `<textarea>` elements that an Air UI component replaces;
- helper functions that Air UI utils already provides.

Claude summarizes the report and proposes the fixes. It does not change anything until you approve.

## Privacy

The plugin does not send your code anywhere. Read the [privacy policy](/privacy) for the network requests it makes.

## Usage examples

After installing the plugin, try prompts like:

- "Add a delete button with an icon to this page"
- "Build a settings form with a name field, an email field and a save button"
- "Install Air UI in this Nuxt project"
- "Change the primary brand color to purple"
- "Convert this page to Air UI components"
- "What changed in Air UI since the version I have?"
- "/air-ui:audit"
