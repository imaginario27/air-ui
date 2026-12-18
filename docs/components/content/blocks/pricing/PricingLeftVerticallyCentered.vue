<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody class="gap-10">
            <Heading
                overtitle="Overtitle"
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.LEFT"
                class="max-w-3xl"
            />

            <TabBar v-model="activeIndex" :tabs :tabStyle="TabStyle.PILL" :tabSize="TabSize.SM" class="self-center" />

            <div
                :class="[
                    'grid',
                    'w-full',
                    'max-w-5xl',
                    'self-center',
                    'gap-6 md:gap-0',
                    'items-center',
                    'md:grid-cols-3',
                ]"
            >
                <SubscriptionPlanCard
                    v-for="(plan, index) in plans"
                    :key="index"
                    :title="plan.title"
                    description="Description"
                    :features="plan.features"
                    :isFeatured="plan.isFeatured"
                    :isYearly
                    featuredBadgeText="Most popular"
                    :class="cardClass(index, plan.isFeatured)"
                />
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
const plans = [
    { title: 'Plan name', isFeatured: false, features: Array(5).fill('Feature') },
    { title: 'Plan name', isFeatured: true, features: Array(6).fill('Feature') },
    { title: 'Plan name', isFeatured: false, features: Array(5).fill('Feature') },
]

// Computed classes
const cardClass = (index: number, isFeatured: boolean) => [
    'shadow-lg',
    isFeatured && 'shadow-xl md:py-10 relative z-10',
    !isFeatured && index === 0 && 'md:rounded-r-none md:border-r-0',
    !isFeatured && index === 2 && 'md:rounded-l-none md:border-l-0',
]
</script>
