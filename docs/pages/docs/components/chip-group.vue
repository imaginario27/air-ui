<template>
    <Section>
        <SectionBody>
            <TabBar v-model="activeIndex" :tabs />
            <ContentRenderer v-if="data" :value="data" />
            <ContentRenderFallback v-else />
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
definePageMeta({
    title: 'Chip group',
    layout: 'docs',
    overtitle: 'Components',
    description: 'Group of chips that manages single or multiple selection, for filters and choices.',
})

// Route
const route = useRoute()
const cleanPath = computed(() => route.path.split('?')[0]!.split('#')[0]!)

const { data } = await useAsyncData(() => queryCollection('content').path(cleanPath.value).first())

// States
const activeIndex = ref(1)

// Tabs
const tabs: TabItem[] = [
    {
        text: 'Chip',
        to: `/${DocsAppSlug.DOCS}/${DocsAppSlug.COMPONENTS}/chip`,
    },
    {
        text: 'Chip group',
        to: `/${DocsAppSlug.DOCS}/${DocsAppSlug.COMPONENTS}/chip-group`,
    },
]
</script>
