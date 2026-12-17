---
name: upgrade
description: Upgrade the AirUI packages (@imaginario27/air-ui-ds and @imaginario27/air-ui-utils) in a project. Use when the user asks to update, upgrade or bump AirUI, asks what changed between versions, or whether it is safe to update.
---

# Upgrading AirUI

## 1. Know where the project is

Call `get_installed_versions` (MCP server `airui-local`). It gives the installed and declared versions of both packages. If AirUI is not installed, stop and tell the user.

## 2. Read what changed

Call `get_changelog` for each package (`package: "ds"` and `package: "utils"`). By default it returns every entry after the installed version up to the latest published. Pass `to` to stop at a specific version. If it says it could not reach the published changelog, tell the user the list may be incomplete.

Entries are grouped as `Added`, `Fixed` and `Changed`, with component, prop and enum names in backticks. There is no separate breaking-changes section, so read `Changed` and `Fixed` carefully and flag anything that renames, removes or changes the behavior of something.

## 3. Check what affects this project

For every name in backticks that looks like a component, prop, enum member or util, search the project with Grep. Report only the changes that touch code the project actually uses, and say how many places. Summarize the rest in one line.

## 4. Propose the update

Show: the versions (installed → latest), the relevant changes, and the command for the project's package manager (look for `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock` or `bun.lock`). Update `air-ui-ds` and `air-ui-utils` together, because the design system extends the utils package. **Wait for the user's approval before running it.**

## 5. After the update

1. Call `get_installed_versions` again to confirm the new versions.
2. Run the `audit` skill to catch usages that no longer fit.
3. Run the project's typecheck and tests if it has them, and report failures with the file and the matching changelog entry.
4. If the theme files were copied into the project (`assets/css/theme/`), compare them with the ones in `node_modules/@imaginario27/air-ui-ds/assets/` and tell the user about new tokens. Do not overwrite their customized files.
