<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody class="gap-12">
            <Heading
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.LEFT"
                class="max-w-2xl"
            />

            <Grid :cols="4" :tabletCols="2" :mobileCols="1" class="w-full">
                <div
                    v-for="office in offices"
                    :key="office.id"
                    :class="['flex', 'flex-col', 'gap-3', 'border-l', 'border-border-default', 'pl-4']"
                >
                    <h3 class="text-sm font-semibold">Title</h3>
                    <ul class="flex flex-col gap-2 text-xs text-text-neutral-subtle">
                        <li v-for="item in contactItems" :key="item.icon" class="flex items-center gap-2">
                            <Icon :name="item.icon" iconClass="text-icon-neutral-subtle" />
                            <span>{{ item.text }}</span>
                        </li>
                    </ul>
                </div>
            </Grid>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// Data
const offices = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }]

const contactItems = [
    { icon: 'mdi:map-marker-outline', text: 'Location' },
    { icon: 'mdi:at', text: 'Email' },
    { icon: 'mdi:phone-outline', text: 'Phone' },
]
</script>
