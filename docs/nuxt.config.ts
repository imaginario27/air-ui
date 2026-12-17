// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

const SITE_URL = process.env.NUXT_SITEMAP_URL || process.env.LLM_DOMAIN || 'https://air-ui.netlify.app'

export default defineNuxtConfig({
    compatibilityDate: '2024-11-01',
    devtools: { enabled: false },
    ssr: true,

    nitro: {
        prerender: {
            // Prerender every page reachable from the sidebar/header links; /api and /mcp stay server routes
            crawlLinks: true,
            routes: ['/', '/sitemap.xml', '/robots.txt', '/llms.txt'],
        },
    },

    runtimeConfig: {
        githubToken: process.env.GITHUB_TOKEN,
        githubRepo: 'imaginario27/air-ui',
        cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME,
        cloudinaryApiKey: process.env.CLOUDINARY_API_KEY,
        cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET,
        turnstileSecretKey: process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY,
        public: {
            appName: process.env.APP_NAME || 'Air UI',
            turnstileSiteKey: process.env.CLOUDFLARE_TURNSTILE_SITE_KEY || '',
        },
    },

    modules: [
        '@pinia/nuxt',
        '@nuxt/image',
        '@nuxt/eslint',
        '@vueuse/nuxt',
        '@nuxt/content',
        '@nuxt/icon',
        '@nuxt/fonts',
        'nuxt-llms',
        '@nuxtjs/mcp-toolkit',
        '@nuxtjs/sitemap',
        '@nuxtjs/robots',
        'nuxt-gtag',
    ],

    // Google Analytics (GA4). Only active in production builds
    gtag: {
        id: process.env.GTAG_ID,
        enabled: !!process.env.GTAG_ID,
    },

    $development: {
        gtag: {
            enabled: false,
        },
    },

    plugins: ['@/plugins/vue3-toastify', '@/plugins/prettier'],

    extends: ['../packages/air-ui-ds', '../packages/air-ui-utils'],

    imports: {
        dirs: ['models/**', 'data/**'],
    },

    components: [
        // Auto-import components based only on its name, not path,
        {
            path: '@/components',
            pathPrefix: false,
        },
    ],

    alias: {
        '@air-ui/components': resolve(__dirname, '../packages/air-ui-ds/components'),
    },

    app: {
        head: {
            htmlAttrs: {
                lang: 'en',
            },
            link: [
                // Icons
                {
                    rel: 'apple-touch-icon',
                    sizes: '180x180',
                    href: '/images/favicon/apple-touch-icon.png',
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '192x192',
                    href: '/images/favicon/android-chrome-192x192.png',
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '512x512',
                    href: '/images/favicon/android-chrome-512x512.png',
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '32x32',
                    href: '/images/favicon/favicon-32x32.png',
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '16x16',
                    href: '/images/favicon/favicon-16x16.png',
                },
                {
                    rel: 'icon',
                    type: 'image/x-icon',
                    href: '/images/favicon/favicon.ico',
                },
            ],

            meta: [
                {
                    name: 'viewport',
                    content: 'width=device-width, initial-scale=1.0',
                },
            ],

            title: 'Build modern Nuxt apps',

            // $s is replaced by the page title
            titleTemplate: `%s | ${process.env.APP_NAME || 'AirUI'}`,
        },
    },

    content: {
        build: {
            markdown: {
                toc: {
                    // Table of content Header depth
                    depth: 3,
                },
                highlight: {
                    theme: {
                        default: 'github-dark', //light theme: github-light
                        dark: 'github-dark',
                    },
                },
            },
        },
    },

    fonts: {
        families: [
            {
                name: 'Inter',
                provider: 'google',
                weights: ['100 900'],
                styles: ['normal', 'italic'],
            },
        ],
    },

    icon: {
        customCollections: [
            {
                prefix: 'custom-icon',
                dir: './assets/icons',
                // if you want to include all the icons in nested directories:
                // recursive: true,
            },
        ],
    },

    // Site identity (used by sitemap + robots for absolute URLs)
    site: {
        url: SITE_URL,
        name: process.env.APP_NAME || 'AirUI',
    },

    // robots.txt (Sitemap line is auto-injected from site.url)
    robots: {
        disallow: ['/mcp'],
    },

    llms: {
        domain: SITE_URL,
        title: 'AirUI',
        description: 'AirUI design system documentation and resources',
        sections: [
            {
                title: 'Getting Started',
                description: 'Introduction and setup instructions for AirUI',
                contentCollection: 'content',
                contentFilters: [{ field: 'path', operator: 'LIKE', value: '/docs/getting-started%' }],
            },
            {
                title: 'Components',
                description: 'Documentation for Air UI components',
                contentCollection: 'content',
                contentFilters: [{ field: 'path', operator: 'LIKE', value: '/docs/components%' }],
            },
            {
                title: 'Utilities',
                description: 'Documentation for Air UI utilities',
                contentCollection: 'content',
                contentFilters: [{ field: 'path', operator: 'LIKE', value: '/docs/utils%' }],
            },
            {
                title: 'Blocks',
                description: 'Documentation for Air UI blocks',
                contentCollection: 'content',
                contentFilters: [{ field: 'path', operator: 'LIKE', value: '/docs/blocks%' }],
            },
            {
                title: 'Templates',
                description: 'Documentation for Air UI page templates',
                contentCollection: 'content',
                contentFilters: [{ field: 'path', operator: 'LIKE', value: '/docs/templates%' }],
            },
        ],
    },

    mcp: {
        name: 'airui',
        route: '/mcp',
        version: '1.0.0',
    },

    eslint: {
        // options here
    },

    experimental: {
        asyncContext: true,
    },

    css: ['~/assets/css/main.css', '~/assets/css/docs.css'],

    vite: {
        plugins: [tailwindcss() as any],
        optimizeDeps: {
            include: ['fuse.js', 'html-to-image', 'prettier', 'qrcode.vue', 'shiki', 'vue3-toastify'],
        },
    },
})
