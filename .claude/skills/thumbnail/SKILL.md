---
name: thumbnail
description: Create or regenerate the docs thumbnail (PNG) of an AirUI component, matching the existing thumbnails. Use whenever the user asks to create, redo or fix a thumbnail for a component page, or when a new component page is added to docs/data/portfolio/components.ts without its own image.
---

# thumbnail

Creates `docs/public/images/thumbnails/components/<slug>.png` and points the registry entry at it. The image is taken from the real component, not drawn by hand.

## Style (from the existing thumbnails)

- **572 x 322 px PNG with a transparent background.** The neutral subtle background is not in the file: the components grid paints it on the card (`bg-background-neutral-subtlest/60` in light mode, `bg-theme-neutral-950` in dark mode, see `docs/components/layouts/pages/ComponentsPage.vue`). Never add a white or colored background to the PNG.
- **The component is centered** on the canvas, light theme, with nothing else: no labels, no frame, no extra variants, no mock content.
- **The item is what the playground shows.** It is the component rendered by the first `::component-code` block of its docs page (`## Component`), with the props of that block. To change what the thumbnail shows, change the `props:` of the demo, not the image.
- **Size.** Aim for the visual weight of the existing thumbnails:
  - Form fields: about 370 px wide (`input-field.png` is 373 px), which is `--zoom 1.5` for a field that is 254 px wide in the playground.
  - Atomic components are scaled up so they read at a glance (the checkbox is 60 px, the avatar 96 px, the kbd 114 x 52 px, a single chip 219 x 96 px): use `--zoom 2` or `--zoom 3`. The screenshot is taken at a resolution that matches the zoom, so the result stays sharp.
  - Wide or tall components are reduced to fit the content box of 510 x 260 px, so the margin around them stays similar to the other thumbnails. This is automatic.

## Steps

1. Read `docs/content/docs/components/<slug>.md` and check that its `::component-code` block has the props you want to see. Do not change the demo only to make the thumbnail look different, unless the user asks.
2. Make sure the docs dev server answers on `http://localhost:3000`. Reuse it when it is already running. If it is not, start `npm run docs` in the background and stop that task (and its `nuxt dev` child) when you finish. Never stop a server you did not start.
3. Run, from the repo root:

   ```bash
   node .claude/skills/thumbnail/capture.cjs <slug> [--zoom 2]
   ```

   It opens `/docs/components/<slug>`, takes a transparent screenshot of the component that the first playground renders (the same node its "Download component as PNG" button exports) and places it on the transparent canvas. If that node cannot be found, it falls back to the playground's PNG export, which can lose a fraction of a pixel on the bottom border. It prints the size of the component, the scale applied, and the path of a preview.
4. Open the preview (`<tmp dir>/airui-thumbnail-<slug>-preview.png`, the thumbnail on the card color) with the Read tool and check it. Compare it with one or two similar existing thumbnails (for example `input-field.png` for a field, `badge.png` for a small element). Adjust `--zoom` and run again until it looks right: centered, readable, similar margins.
5. Set `imgUrl` in [docs/data/portfolio/components.ts](../../../docs/data/portfolio/components.ts) to `/images/thumbnails/components/<slug>.png`. Component families with tabs (Badge, Chip) have one entry and one thumbnail, made from the main component.
6. Do not commit unless asked. Use the `commit` skill when asked (`docs(docs): …`).

## Notes

- A thumbnail that already exists is only overwritten when the user asks to redo it.
- The page must render its playground (`::component-code` with `enableExport` on, which is the default). If the export button is missing, the page has no standard playground: tell the user instead of faking the image.
- The script needs `playwright-core` and `sharp` (already in the repo's `node_modules`) and a Chromium-based browser. It looks for Chrome or Edge in the usual places; set `CHROME_PATH` to use another.

## Blocks (`docs/public/images/thumbnails/blocks/<block>-section-<variant>.png`)

- Same 572 x 322 transparent canvas, but the inner white panel (the captured block) is always **510 px wide**; its height varies with the content (about 130-240 px). Never let a block end up narrower than 510 px.
- Capture with `--path /docs/blocks/<slug> --index <n> --width 2000 --out docs/public/images/thumbnails/blocks/<name>.png` (`--index` is the position of the variant's `::component-code` block in the page). The wide viewport makes the block render its desktop layout and keeps it wide enough to reach 510 px.
- A very tall block (e.g. pricing) is limited by the 260 px height and would end up narrower: raise `--width` (pricing needs 2600) until the panel is 510 px wide. Check the printed size: `-> 510xNNNpx`.
- Set `imgUrl` in [docs/data/portfolio/blocks.ts](../../../docs/data/portfolio/blocks.ts).
