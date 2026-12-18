<template>
    <Section :spacing="SectionSpacing.XL" class="!gap-24">
        <SectionHeader>
            <Heading
                overtitle="Changelog"
                title="What's new in AirUI"
                description="Follow the latest features, improvements and fixes we ship."
                headingTag="h1"
                :size="HeadingSize.LG"
                :align="Align.CENTER"
                class="mx-auto max-w-2xl"
            />
        </SectionHeader>

        <SectionBody class="mx-auto w-full max-w-3xl gap-12">
            <article
                v-for="release in releases"
                :key="release.version"
                class="grid gap-4 md:grid-cols-[160px_1fr] md:gap-10"
            >
                <div class="flex flex-row items-center gap-3 md:flex-col md:items-start md:gap-2">
                    <Badge :text="release.version" :color="ColorAccent.PRIMARY_BRAND" />
                    <time class="text-sm text-text-neutral-subtle">{{ release.date }}</time>
                </div>

                <div class="flex flex-col gap-4">
                    <h2 class="text-xl font-semibold">{{ release.title }}</h2>
                    <p class="text-text-neutral-subtle">{{ release.description }}</p>

                    <div v-for="group in release.groups" :key="group.title" class="flex flex-col gap-2">
                        <h3 class="text-sm font-semibold">{{ group.title }}</h3>
                        <List :items="group.items" :listItemIcon="group.icon" />
                    </div>
                </div>
            </article>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
const releases = [
    {
        version: 'v1.4.0',
        date: 'December 10, 2026',
        title: 'Templates and dashboards',
        description: 'A new set of full-page templates to start your project faster.',
        groups: [
            {
                title: 'New',
                icon: 'mdi:plus-circle-outline',
                items: [
                    'Authentication templates with three layouts.',
                    'Settings templates for profile, security and billing.',
                ],
            },
            {
                title: 'Improved',
                icon: 'mdi:arrow-up-circle-outline',
                items: ['Faster rendering in large tables.'],
            },
        ],
    },
    {
        version: 'v1.3.2',
        date: 'November 22, 2026',
        title: 'Stability fixes',
        description: 'A round of fixes reported by the community.',
        groups: [
            {
                title: 'Fixed',
                icon: 'mdi:bug-outline',
                items: ['Color picker value was lost on blur.', 'Dropdown menu position near the viewport edge.'],
            },
        ],
    },
    {
        version: 'v1.3.0',
        date: 'November 3, 2026',
        title: 'Accessibility upgrades',
        description: 'Better keyboard and screen reader support across form fields.',
        groups: [
            {
                title: 'Improved',
                icon: 'mdi:arrow-up-circle-outline',
                items: ['Focus management in modals and drawers.', 'ARIA labels for icon-only buttons.'],
            },
        ],
    },
]
</script>
