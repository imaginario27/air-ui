<template>
    <div>
        <AppHeader useBottomTabsHeader />

        <NavSidebar
            sidebarId="nav-sidebar"
            :menuItems="sidebarMenu"
            :itemsStyleType="SidebarNavMenuItemStyleType.COMPACT"
            itemsCustomClass="!font-medium"
            :headerHeight="headerHeightOffset"
            :expandedWidth="expandedSidebarWidth"
            class="border-border-neutral-subtle"
        />

        <ContentBody hasSidebar :sidebarWidth="expandedSidebarWidth" class="flex-row">
            <MainContent :tocSidebarWidth="Number(hasTableOfContent ? tocSidebarWidth : 0)">
                <ContentPageHeader
                    v-if="isComponentPage || isBlocksPage || isTemplatesPage"
                    :type="hasOvertitle ? PageTitleType.WITH_OVERTITLE : PageTitleType.SIMPLE"
                    hasGoBackLink
                    :goBackText="goBackText"
                    :goBackLink="goBackLink"
                    class="border-border-neutral-subtle"
                />

                <ContentPageHeader
                    v-else-if="isUtilsPage"
                    :type="hasOvertitle ? PageTitleType.WITH_OVERTITLE : PageTitleType.SIMPLE"
                    :hasGoBackLink="isUtilsChildPage"
                    :goBackText="goBackText"
                    :goBackLink="goBackLink"
                    class="border-border-neutral-subtle"
                >
                    <template v-if="hasPageMetadata" #bottom>
                        <PageMetadata :data="pageMetadata" />
                    </template>
                </ContentPageHeader>

                <ContentPageHeader
                    v-else
                    :type="hasOvertitle ? PageTitleType.WITH_OVERTITLE : PageTitleType.SIMPLE"
                    class="border-border-neutral-subtle"
                />

                <slot />

                <DocsMobileContentFooter v-if="isMobile && hasTableOfContent" />

                <AppFooter />
            </MainContent>

            <DocsSidebar
                v-if="hasTableOfContent"
                :tocTitle
                :tocLinks
                :topOffset="headerHeightOffset + 32"
                :maxWidth="tocSidebarWidth"
                class="hidden lg:flex"
            />
        </ContentBody>

        <DocsScrollToTopButton />
    </div>
</template>
<script setup lang="ts">
// States
const tocTitle = ref('On this page')
const tocSidebarWidth = 280
const headerHeightOffset = 121

// Route
const route = useRoute()
const cleanPath = computed(() => {
    return route.path?.split('?')[0]?.split('#')[0] || ''
})

// Composables
const { isMobile } = useIsMobile()
useDocsSeo()

// Computed states
const hasOvertitle = computed(() => route.meta.overtitle || null)
const hasTableOfContent = computed(() => tocLinks.value.length)
const hasPageMetadata = computed(() => {
    const { category, tags, updatedAt } = route.meta

    return Boolean(category || (Array.isArray(tags) && tags.length > 0) || updatedAt)
})

const pageMetadata = computed(() => {
    return {
        category: route.meta.category as string,
        tags: route.meta.tags as string[],
        updatedAt: route.meta.updatedAt as string,
    }
})

const isComponentPage = computed(() => {
    const path = cleanPath.value
    const basePath = `/${DocsAppSlug.DOCS}/${DocsAppSlug.COMPONENTS}`

    if (!path) return false

    return new RegExp(`^${basePath}/.+`).test(path) // Has component name slug
})

const isBlocksPage = computed(() => {
    const path = cleanPath.value
    const basePath = `/${DocsAppSlug.DOCS}/${DocsAppSlug.BLOCKS}`

    if (!path) return false

    return new RegExp(`^${basePath}/.+`).test(path) // Has block name slug
})

const isTemplatesPage = computed(() => {
    const path = cleanPath.value
    const basePath = `/${DocsAppSlug.DOCS}/${DocsAppSlug.TEMPLATES}`

    if (!path) return false

    return new RegExp(`^${basePath}/.+`).test(path) // Has template name slug
})

const isUtilsRootPage = computed(() => {
    const path = cleanPath.value
    return !!path && path === `/${DocsAppSlug.DOCS}/${DocsAppSlug.UTILS}`
})

const isUtilsChildPage = computed(() => {
    const path = cleanPath.value
    return !!path && path.startsWith(`/${DocsAppSlug.DOCS}/${DocsAppSlug.UTILS}/`)
})

const isUtilsPage = computed(() => {
    return isUtilsRootPage.value || isUtilsChildPage.value
})

const goBackLink = computed(() => {
    if (isComponentPage.value) {
        return `/${DocsAppSlug.DOCS}/${DocsAppSlug.COMPONENTS}`
    } else if (isBlocksPage.value) {
        return `/${DocsAppSlug.DOCS}/${DocsAppSlug.BLOCKS}`
    } else if (isTemplatesPage.value) {
        return `/${DocsAppSlug.DOCS}/${DocsAppSlug.TEMPLATES}`
    } else if (isUtilsChildPage.value) {
        return `/${DocsAppSlug.DOCS}/${DocsAppSlug.UTILS}`
    } else {
        return undefined
    }
})

const goBackText = computed(() => {
    if (isComponentPage.value) {
        return 'Back to components'
    } else if (isBlocksPage.value) {
        return 'Back to blocks'
    } else if (isTemplatesPage.value) {
        return 'Back to templates'
    } else if (isUtilsChildPage.value) {
        return 'Back to utils'
    } else {
        return undefined
    }
})

const expandedSidebarWidth = computed(() => {
    return isUtilsPage.value ? 320 : 240
})

// Computed navigation items
const sidebarMenu = computed<SidebarMenuItem[]>(() => {
    const path = cleanPath.value

    if (!path) return []

    switch (true) {
        case path.startsWith(`/${DocsAppSlug.DOCS}/${DocsAppSlug.COMPONENTS}`):
            return sidebarComponentsMenu

        case path.startsWith(`/${DocsAppSlug.DOCS}/${DocsAppSlug.BLOCKS}`):
            return sidebarBlocksMenu

        case path.startsWith(`/${DocsAppSlug.DOCS}/${DocsAppSlug.TEMPLATES}`):
            return sidebarTemplatesMenu

        case path.startsWith(`/${DocsAppSlug.DOCS}/${DocsAppSlug.UTILS}`):
            return sidebarUtilsMenu

        case path.startsWith(`/${DocsAppSlug.DOCS}/`):
            return sidebarGettingStartedMenu

        default:
            return []
    }
})

// TOC Links
const { data } = await useAsyncData(
    () => `docs-layout-toc:${cleanPath.value}`,
    () => queryCollection('content').path(cleanPath.value).first(),
    {
        watch: [cleanPath],
    },
)

// Up to depth level 3 links
const tocLinks = computed(() => {
    const filterDepth = (links: TOCLink[]): TOCLink[] => {
        return links
            .filter((link) => link.depth <= 3)
            .map((link) => ({
                ...link,
                children: link.children ? filterDepth(link.children) : [],
            }))
    }

    return data.value?.body?.toc?.links ? filterDepth(data.value.body.toc.links) : []
})
</script>
