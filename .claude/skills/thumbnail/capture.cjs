#!/usr/bin/env node
/**
 * Creates a docs thumbnail for a component page.
 *
 * It opens /docs/components/<slug>, takes a transparent screenshot of the component rendered by the first
 * playground (the node that the "Download component as PNG" button exports) at a resolution high enough for
 * the requested zoom, and places it, centered, on a transparent 572x322 canvas like the existing thumbnails.
 * If that node cannot be found, it falls back to the PNG export of the playground.
 *
 * Usage:
 *   node .claude/skills/thumbnail/capture.cjs <slug> [--zoom 2] [--base http://localhost:3000]
 *        [--out <file.png>] [--preview <file.png>]
 *
 *   slug     page slug of the component, e.g. number-field (docs/content/docs/components/<slug>.md)
 *   --zoom   scale of the component, 1 by default. It never goes beyond the maximum content box.
 *   --out    default: docs/public/images/thumbnails/components/<slug>.png
 *   --preview  default: <os tmp dir>/airui-thumbnail-<slug>-preview.png (the thumbnail on the card color)
 */
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const root = path.resolve(__dirname, '../../..')
const { chromium } = require(require.resolve('playwright-core', { paths: [root] }))
const sharp = require(require.resolve('sharp', { paths: [root] }))

const CANVAS = { width: 572, height: 322 }
const MAX_CONTENT = { width: 510, height: 260 }
const PIXEL_RATIO = Math.max(2, Math.ceil(Number(process.argv.includes('--zoom') ? process.argv[process.argv.indexOf('--zoom') + 1] : 1)))

const args = process.argv.slice(2)
const slug = args.find((arg, index) => !arg.startsWith('--') && !args[index - 1]?.startsWith('--'))
const option = (name, fallback) => {
    const index = args.indexOf(`--${name}`)
    return index === -1 ? fallback : args[index + 1]
}

if (!slug) {
    console.error('Usage: node capture.cjs <slug> [--zoom 2] [--base http://localhost:3000] [--out file] [--preview file]')
    process.exit(1)
}

const zoom = Number(option('zoom', '1'))
const base = option('base', 'http://localhost:3000')
const out = path.resolve(root, option('out', `docs/public/images/thumbnails/components/${slug}.png`))
const preview = path.resolve(option('preview', path.join(os.tmpdir(), `airui-thumbnail-${slug}-preview.png`)))

const findBrowser = () => {
    const candidates = [
        process.env.CHROME_PATH,
        'C:/Program Files/Google/Chrome/Application/chrome.exe',
        'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
        'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
        'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
    ]

    return candidates.find((candidate) => candidate && fs.existsSync(candidate))
}

;(async () => {
    const browser = await chromium.launch({ executablePath: findBrowser() })

    try {
        const context = await browser.newContext({
            viewport: { width: 1280, height: 900 },
            colorScheme: 'light',
            deviceScaleFactor: PIXEL_RATIO,
            acceptDownloads: true,
        })
        const page = await context.newPage()

        await page.goto(`${base}/docs/components/${slug}`, { waitUntil: 'networkidle', timeout: 180000 })

        const exportButton = page.getByRole('button', { name: 'Download component as PNG' }).first()
        await exportButton.waitFor({ timeout: 60000 })
        await page.evaluate(() => document.fonts.ready)
        await page.waitForTimeout(800)

        const raw = path.join(os.tmpdir(), `airui-thumbnail-${slug}-raw.png`)
        let rawRatio = PIXEL_RATIO

        // The component of the first playground: the sibling of the export actions, inside the preview wrapper
        const target = exportButton
            .locator('xpath=ancestor::div[contains(@class, "relative")][1]')
            .locator(':scope > div[class*="justify-center"] > *')
            .first()

        if (await target.count()) {
            // Only the component may paint: clear the background of everything that wraps it
            await target.evaluate((element) => {
                for (let node = element.parentElement; node; node = node.parentElement) {
                    node.style.setProperty('background', 'transparent', 'important')
                }
            })
            await target.screenshot({ path: raw, omitBackground: true })
        } else {
            const [download] = await Promise.all([page.waitForEvent('download'), exportButton.click()])
            await download.saveAs(raw)
            rawRatio = 2 // pixelRatio used by the playground export (ComponentCode.vue)
        }

        // Color of the card that shows the thumbnail in the components grid (bg-background-neutral-subtlest/60)
        const [r, g, b] = await page.evaluate(() => {
            const element = document.createElement('div')
            element.style.backgroundColor = 'var(--color-background-neutral-subtlest)'
            document.body.appendChild(element)
            const match = getComputedStyle(element).backgroundColor.match(/[\d.]+/g) ?? [248, 249, 252]
            element.remove()
            return match.slice(0, 3).map(Number)
        })
        const card = { r: Math.round(r * 0.6 + 255 * 0.4), g: Math.round(g * 0.6 + 255 * 0.4), b: Math.round(b * 0.6 + 255 * 0.4) }

        // Size of the component in CSS pixels, scaled to the requested zoom and limited to the content box
        const meta = await sharp(raw).metadata()
        const cssWidth = meta.width / rawRatio
        const cssHeight = meta.height / rawRatio
        const factor = Math.min(zoom, MAX_CONTENT.width / cssWidth, MAX_CONTENT.height / cssHeight)
        const width = Math.max(1, Math.round(cssWidth * factor))
        const height = Math.max(1, Math.round(cssHeight * factor))

        const content = await sharp(raw).resize(width, height, { kernel: 'lanczos3' }).png().toBuffer()
        const left = Math.round((CANVAS.width - width) / 2)
        const top = Math.round((CANVAS.height - height) / 2)
        const transparent = { r: 0, g: 0, b: 0, alpha: 0 }

        const canvas = (background) =>
            sharp({ create: { ...CANVAS, channels: 4, background } }).composite([{ input: content, left, top }]).png()

        fs.mkdirSync(path.dirname(out), { recursive: true })
        await canvas(transparent).toFile(out)
        await canvas({ ...card, alpha: 1 }).toFile(preview)

        console.log(`component ${cssWidth}x${cssHeight}px -> ${width}x${height}px (x${factor.toFixed(2)})`)
        console.log(`thumbnail: ${out}`)
        console.log(`preview on the card color: ${preview}`)
    } finally {
        await browser.close()
    }
})().catch((error) => {
    console.error(error.message)
    process.exit(1)
})
