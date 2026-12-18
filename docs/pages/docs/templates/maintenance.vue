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
    title: 'Maintenance',
    layout: 'docs',
    overtitle: 'Templates',
    description:
        'The maintenance template is a full-page status screen that tells users the service is temporarily unavailable, with an estimated time and support actions. It comes with the brand panel on the left, on the right, or centered over a brand background.',
})

// Route
const route = useRoute()
const cleanPath = computed(() => route.path.split('?')[0]!.split('#')[0]!)

const { data } = await useAsyncData(() => queryCollection('content').path(cleanPath.value).first())
</script>
