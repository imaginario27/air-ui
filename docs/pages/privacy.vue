<template>
    <ContentRenderer v-if="data" :value="data" />
    <ContentRenderFallback v-else />
</template>

<script setup lang="ts">
definePageMeta({
    layout: 'legal',
    title: 'Privacy policy',
    description: 'How the AirUI documentation site, its MCP server and the Claude Code plugin handle data.',
})

const config = useRuntimeConfig()
const {
    public: { appName },
} = config

useHead(() => ({
    title: pageTitle('Privacy policy', appName as string),
}))

const { data } = await useAsyncData('privacy', () => queryCollection('content').path('/privacy').first())
</script>
