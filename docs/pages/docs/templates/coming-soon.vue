<template>
    <Section>
        <SectionBody>
            <ContentRenderer v-if="data" :value="data" />
            <ContentRenderFallback v-else />
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
definePageMeta({
    title: 'Coming soon',
    layout: 'docs',
    overtitle: 'Templates',
    description:
        'The coming soon template is a pre-launch page with a countdown and an email capture form. It comes with the brand panel on the left, on the right, or centered over a brand background.',
})

// Route
const route = useRoute()
const cleanPath = computed(() => route.path.split('?')[0]!.split('#')[0]!)

const { data } = await useAsyncData(() => queryCollection('content').path(cleanPath.value).first())
</script>
