<template>
    <Section :spacing="SectionSpacing.MD" :hasSidePadding="false">
        <div :class="['grid', 'items-stretch', 'gap-12', 'w-full', 'md:grid-cols-2']">
            <ContentPlaceholder text="Replace" :class="['h-full', 'min-h-80']" />

            <div
                :class="[
                    'flex',
                    'flex-col',
                    'justify-center',
                    'gap-8',
                    'px-content-side-padding-mobile',
                    'md:pl-0',
                    'md:pr-16',
                ]"
            >
                <Heading
                    overtitle="Overtitle"
                    title="Everything you need to ship"
                    description="A modern UI toolkit powered by Tailwind CSS. Flexible, fast, and designed for real-world apps."
                    headingTag="h2"
                    :size="HeadingSize.LG"
                    :align="Align.LEFT"
                />

                <div :class="['flex', 'flex-col', 'gap-6']">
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
            </div>
        </div>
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
]
</script>
