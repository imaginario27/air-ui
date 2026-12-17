<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody :class="['grid', 'items-start', 'gap-12', 'md:grid-cols-2']">
            <Heading
                overtitle="Overtitle"
                title="Everything you need to ship"
                description="A modern UI toolkit powered by Tailwind CSS. Flexible, fast, and designed for real-world apps."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.LEFT"
            />

            <div :class="['grid', 'gap-x-8', 'gap-y-8', 'sm:grid-cols-2']">
                <div v-for="feature in features" :key="feature.title" :class="['flex', 'flex-col', 'gap-3']">
                    <ContainedIcon
                        :icon="feature.icon"
                        :shape="IconContainerShape.SQUARE"
                        :styleType="IconContainerStyleType.FILLED"
                        :color="ColorAccent.SECONDARY_BRAND"
                        :size="IconContainerSize.SM"
                    />

                    <div :class="['flex', 'flex-col', 'gap-1']">
                        <h3 :class="['text-base', 'font-semibold']">
                            {{ feature.title }}
                        </h3>
                        <p :class="['text-base', 'text-text-neutral-subtle']">
                            {{ feature.description }}
                        </p>
                    </div>

                    <ActionButton
                        :actionType="ButtonActionType.LINK"
                        :styleType="ButtonStyleType.PRIMARY_BRAND_TRANSPARENT"
                        :size="ButtonSize.SM"
                        text="Link text"
                        icon="mdi:arrow-right"
                        :iconPosition="IconPosition.RIGHT"
                        to="#"
                        :class="['px-0!']"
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
