<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody :class="['items-center', 'gap-10']">
            <Heading
                overtitle="Overtitle"
                title="Everything you need to ship"
                description="A modern UI toolkit powered by Tailwind CSS. Flexible, fast, and designed for real-world apps."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.CENTER"
                :class="['max-w-3xl']"
            />

            <div :class="['grid', 'gap-x-12', 'gap-y-8', 'w-full', 'max-w-2xl', 'sm:grid-cols-2']">
                <div v-for="feature in features" :key="feature.title" :class="['flex', 'flex-col', 'gap-1']">
                    <Feature :icon="feature.icon" :title="feature.title" :description="feature.description" />
                    <ActionButton
                        :actionType="ButtonActionType.LINK"
                        :styleType="ButtonStyleType.PRIMARY_BRAND_TRANSPARENT"
                        :size="ButtonSize.SM"
                        text="Link text"
                        icon="mdi:arrow-right"
                        :iconPosition="IconPosition.RIGHT"
                        to="#"
                        :class="['px-0!', 'ml-[34px]']"
                    />
                </div>
            </div>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// Data
const features = [
    {
        icon: 'mdi:lightning-bolt-outline',
        title: 'Fast by default',
        description: 'Utility-first styling keeps your interfaces light and quick to render.',
    },
    {
        icon: 'mdi:shield-check-outline',
        title: 'Accessible components',
        description: 'Keyboard support and ARIA attributes are built into every component.',
    },
    {
        icon: 'mdi:palette-outline',
        title: 'Themeable tokens',
        description: 'Change colors, radius and spacing from a single set of design tokens.',
    },
    {
        icon: 'mdi:puzzle-outline',
        title: 'Composable by design',
        description: 'Combine small building blocks to create the layouts your product needs.',
    },
]
</script>
