<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody :class="['grid', 'items-start', 'gap-12', 'md:grid-cols-2']">
            <Heading
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.LEFT"
            />

            <div :class="['grid', 'gap-x-8', 'gap-y-6', 'sm:grid-cols-2']">
                <div v-for="member in members" :key="member" class="flex items-center gap-3">
                    <Avatar displayName="First Last" :size="AvatarSize.MD" />
                    <div class="flex flex-col">
                        <span class="text-xs font-semibold">Name</span>
                        <span class="text-xs font-semibold text-text-primary-brand-default">Role</span>
                        <span class="text-xs text-text-neutral-subtle">Location</span>
                    </div>
                </div>
            </div>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// Data
const members = [1, 2, 3, 4, 5, 6]
</script>
