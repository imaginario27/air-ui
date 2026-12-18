<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody class="items-center gap-10">
            <Heading
                overtitle="Overtitle"
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.CENTER"
                class="max-w-3xl"
            />

            <TabBar v-model="activeIndex" :tabs :tabStyle="TabStyle.PILL" :tabSize="TabSize.SM" class="self-center" />

            <div :class="['grid', 'w-full', 'max-w-5xl', 'self-center', 'gap-10', 'md:grid-cols-3']">
                <div v-for="(plan, index) in plans" :key="index" class="flex flex-col gap-6">
                    <div class="flex flex-col gap-3">
                        <div class="flex items-center justify-between gap-3">
                            <span class="font-semibold text-text-primary-brand-default">Plan name</span>
                            <Badge v-if="plan.isFeatured" text="Badge" :color="ColorAccent.PRIMARY_BRAND" />
                        </div>

                        <span class="text-4xl font-semibold">
                            0€<span class="text-text-neutral-subtle font-normal text-lg"
                                >/{{ isYearly ? 'year' : 'month' }}</span
                            >
                        </span>

                        <p class="text-sm">Description</p>
                    </div>

                    <ActionButton
                        text="Get started today"
                        :styleType="
                            plan.isFeatured ? ButtonStyleType.PRIMARY_BRAND_FILLED : ButtonStyleType.NEUTRAL_OUTLINED
                        "
                        class="w-full"
                    />

                    <List :items="plan.features" listItemIcon="mdi:check" />
                </div>
            </div>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const activeIndex = ref(0)
const isYearly = computed(() => activeIndex.value === 1)

// Tabs
const tabs: TabItem[] = [{ text: 'Monthly' }, { text: 'Yearly' }]

// Data
const features = Array(6).fill('Feature')
const plans = [
    { isFeatured: false, features },
    { isFeatured: true, features },
    { isFeatured: false, features },
]
</script>
