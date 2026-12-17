## Who this applies to

This policy covers the Air UI documentation site at `air-ui.netlify.app`, its MCP server at `air-ui.netlify.app/mcp`, and the Air UI plugin for Claude Code. Air UI is an open source design system maintained by imaginario27. The npm packages `@imaginario27/air-ui-ds` and `@imaginario27/air-ui-utils` run inside your own application and do not send data to us.

## The documentation site

| Service | What it does | Data involved |
| --- | --- | --- |
| Analytics | When analytics is enabled for the deployment, the site uses Google Analytics 4. | Google may set cookies and collect usage data such as the pages you visit, your approximate location, and your device and browser. Google processes it under [its own privacy policy](https://policies.google.com/privacy). |
| Hosting | The site is hosted by Netlify. | Like any web host, Netlify processes request data such as your IP address in its server logs. |
| Theme preference | The site may store your light or dark theme choice in your browser to show it on your next visit. | Stays on your device. |

## The feedback form

If you send feedback from the site, we receive what you type: the title, the description, an optional GitHub username, and up to four optional PNG or JPEG screenshots. The form also sends the address of the page, your browser's user agent and the size of your browser window, to help reproduce the problem.

The feedback is published as a **public issue** in the [Air UI GitHub repository](https://github.com/imaginario27/air-ui). Screenshots are stored on an image hosting service so they can be shown in that issue. Do not include personal or confidential information in feedback.

To limit spam, your IP address is used to rate-limit and to detect duplicate submissions, and it is sent, with a verification token, to Cloudflare Turnstile when that check is enabled. The IP address is not published in the issue.

## The MCP server

The MCP server answers requests from AI assistants: it receives the tool name and its arguments, such as a search term, a component name or a documentation path, and returns documentation. It does not ask for or store personal data. As with the rest of the site, Netlify processes request metadata such as the IP address in its logs.

## The Claude Code plugin

The plugin runs on your computer. Its local MCP server and its hooks only read files in your project, mainly the installed Air UI packages in `node_modules` and the `.vue` files you edit, to answer questions and check code. **Your code is not sent to us or to any service by the plugin.** The plugin makes these network requests, none of which includes your code:

| Host | Purpose | Data in the request |
| --- | --- | --- |
| `air-ui.netlify.app` | The documentation MCP server. | The search terms, component names and paths that Claude asks for. |
| `registry.npmjs.org` | Reads the latest published version of the Air UI packages at the start of a session. | The package name. |
| `unpkg.com` | Reads the published changelog of an Air UI package when you ask what changed. | The package name and version. |

Claude itself handles your conversation under Anthropic's terms and privacy policy, which this plugin does not change.

## Your choices

You can block or clear cookies in your browser, and opt out of Google Analytics with [Google's browser add-on](https://tools.google.com/dlpage/gaoptout). You can remove the plugin at any time with `/plugin uninstall air-ui@airui`.

## Changes and contact

We may update this page when the site, the MCP server or the plugin change, and the date below will change with it. For questions or requests about data, open an issue in the [GitHub repository](https://github.com/imaginario27/air-ui/issues).

Last updated: December 17, 2026.
