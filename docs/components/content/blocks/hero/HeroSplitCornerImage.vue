<template>
    <Section
        :spacing="SectionSpacing.MD"
        :bottomSpacing="SectionSpacing.NONE"
        :hasSidePadding="false"
    >
        <div :class="['grid', 'items-end', 'gap-12', 'w-full', 'md:grid-cols-2']">
            <div
                :class="[
                    'flex',
                    'flex-col',
                    'gap-6',
                    'pb-6',
                    'px-content-side-padding-mobile',
                    'md:pl-16',
                    'md:pr-0',
                ]"
            >
                <h1 :class="['text-5xl', 'sm:text-6xl', 'tracking-tight', 'font-bold']">
                    Build scalable Nuxt interfaces with
                    <span class="text-text-primary-brand-default">AirUI</span>
                </h1>

                <p :class="['text-text-neutral-subtle', 'text-lg', 'sm:text-xl/8']">
                    A modern UI toolkit powered by Tailwind CSS. Flexible, fast, and designed for real-world apps.
                </p>

                <div :class="['flex', 'flex-col md:flex-row', 'gap-3', 'mt-4']">
                    <ActionButton
                        :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                        :size="ButtonSize.XXL"
                        text="Get started"
                        isMobileFullWidth
                        :class="[
                            isDark && ['shadow-md', 'shadow-background-primary-brand-default/40', 'transition-shadow'],
                        ]"
                    />
                    <ActionButton
                        :size="ButtonSize.XXL"
                        text="Explore components"
                        :iconPosition="IconPosition.RIGHT"
                        icon="mdi:arrow-right"
                        isMobileFullWidth
                        :class="[isDark && ['shadow-md', 'shadow-border-default/40', 'transition-shadow']]"
                    />
                </div>
            </div>

            <ContentPlaceholder
                text="Replace"
                :class="['aspect-video']"
            />
        </div>
    </Section>
</template>
<script setup lang="ts">
// Composables
const darkModeStore = useDarkMode()
const { isDark } = darkModeStore
</script>
