<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody class="gap-10">
            <Heading
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.LEFT"
                class="max-w-2xl"
            />

            <div :class="['grid', 'gap-8', 'w-full', 'sm:grid-cols-2', 'lg:grid-cols-3']">
                <div v-for="member in members" :key="member" class="flex flex-col gap-3">
                    <ContentPlaceholder text="Replace" :class="imageAspectClass" />
                    <div class="flex flex-col">
                        <span class="text-sm font-semibold">Name</span>
                        <span class="text-xs font-semibold text-text-primary-brand-default">Role</span>
                    </div>
                    <p class="text-xs text-text-neutral-subtle">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
                        laudantium, totam rem aperiam.
                    </p>
                    <div class="flex items-center gap-1">
                        <ActionIconButton
                            v-for="social in socials"
                            :key="social"
                            :actionType="ButtonActionType.LINK"
                            :styleType="ButtonStyleType.NEUTRAL_TRANSPARENT"
                            :size="ButtonSize.XS"
                            :icon="social"
                            to="#"
                            ariaLabel="Social link"
                        />
                    </div>
                </div>
            </div>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// Composables
const imageAspectClass = useAspectRatioClass(AspectRatio.AR_16_9)

// Data
const members = [1, 2, 3, 4, 5, 6]
const socials = ['mdi:linkedin', 'mdi:twitter', 'mdi:github']
</script>
