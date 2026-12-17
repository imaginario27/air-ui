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
    title: 'Verify email',
    layout: 'docs',
    overtitle: 'Templates',
    description:
        'The verify email template is a full-page confirmation screen that asks the user to check their inbox, with a resend action. It comes with the brand panel on the left, on the right, or centered over a brand background.',
})

// Route
const route = useRoute()
const cleanPath = computed(() => route.path.split('?')[0]!.split('#')[0]!)

const { data } = await useAsyncData(() => queryCollection('content').path(cleanPath.value).first())
</script>
