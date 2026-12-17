<template>
    <AppHeader :showMobileSidebarToggle="false" />
    <MainContent :tocSidebarWidth="0">
        <Section :spacing="SectionSpacing.XL" class="bg-background-primary-brand-soft/30">
            <SectionBody>
                <Heading
                    :title="String(route.meta.title ?? '')"
                    :description="String(route.meta.description ?? '')"
                    :align="Align.CENTER"
                    headingTag="h1"
                />
            </SectionBody>
        </Section>
        <Section>
            <SectionBody :class="['w-full', 'max-w-3xl', 'mx-auto']">
                <slot />
            </SectionBody>
        </Section>
    </MainContent>
    <AppFooter />
</template>

<script setup lang="ts">
const route = useRoute()
</script>
