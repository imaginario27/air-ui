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

            <div :class="['grid', 'gap-8', 'w-full', 'grid-cols-2', 'lg:grid-cols-4']">
                <div v-for="member in members" :key="member" class="flex flex-col items-center gap-3 text-center">
                    <Avatar displayName="First Last" :size="AvatarSize.XXXXL" />
                    <div class="flex flex-col">
                        <span class="text-sm font-semibold">Name</span>
                        <span class="text-xs font-semibold text-text-primary-brand-default">Role</span>
                    </div>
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
// Data
const members = [1, 2, 3, 4]
const socials = ['mdi:linkedin', 'mdi:twitter', 'mdi:github']
</script>
