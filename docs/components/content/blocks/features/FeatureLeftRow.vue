<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody :class="['gap-10']">
            <Heading
                overtitle="Overtitle"
                title="Everything you need to ship"
                description="A modern UI toolkit powered by Tailwind CSS. Flexible, fast, and designed for real-world apps."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.LEFT"
                :class="['max-w-3xl']"
            />

            <div :class="['grid', 'gap-x-12', 'gap-y-8', 'w-full', 'md:grid-cols-3']">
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
]
</script>
