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
    title: 'Sign up',
    layout: 'docs',
    overtitle: 'Templates',
    description:
        'The sign up template is a full-page registration screen with Google access, name, email and password fields and the secure password conditions. It comes with the brand panel on the left, on the right, or centered over a brand background.',
})

// Route
const route = useRoute()
const cleanPath = computed(() => route.path.split('?')[0]!.split('#')[0]!)

const { data } = await useAsyncData(() => queryCollection('content').path(cleanPath.value).first())
</script>
