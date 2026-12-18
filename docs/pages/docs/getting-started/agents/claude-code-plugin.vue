<template>
    <Section>
        <SectionBody>
            <ContentRenderer v-if="data" :value="data" />
            <ContentRenderFallback v-else />

            <ContentFooterNavigation
                :previousPage="{
                    label: 'LLMs.txt',
                    link: `/${DocsAppSlug.DOCS}/${DocsAppSlug.GETTING_STARTED}/${DocsAppSlug.AGENTS}/llms-txt`,
                    description: 'Learn about the LLMs.txt file and how to use it with AirUI.',
                }"
            />
        </SectionBody>
    </Section>
</template>

<script setup lang="ts">
definePageMeta({
    title: 'Claude Code plugin',
    layout: 'docs',
    overtitle: 'Getting Started',
    description:
        'Install the Air UI plugin to give Claude Code the docs, the design system rules and a hardcoded colors check.',
})

// Route
const route = useRoute()
const cleanPath = computed(() => route.path.split('?')[0]!.split('#')[0]!)

const { data } = await useAsyncData(() => queryCollection('content').path(cleanPath.value).first())
</script>
