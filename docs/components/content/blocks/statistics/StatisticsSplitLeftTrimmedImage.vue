<template>
    <Section :spacing="SectionSpacing.MD" :hasSidePadding="false">
        <SectionBody :class="['grid', 'items-stretch', 'gap-12', 'w-full', 'md:grid-cols-2']">
            <ContentPlaceholder text="Replace" class="h-full min-h-80" />

            <div
                :class="[
                    'flex',
                    'flex-col',
                    'justify-center',
                    'gap-8',
                    'px-content-side-padding-mobile',
                    'md:pl-0',
                    'md:pr-16',
                ]"
            >
                <Heading
                    title="Title"
                    description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                    headingTag="h2"
                    :size="HeadingSize.LG"
                    :align="Align.LEFT"
                />

                <div :class="['grid', 'gap-6', 'grid-cols-2']">
                    <MetricCard
                        v-for="stat in stats"
                        :key="stat.id"
                        :class="[
                            'border-0!',
                            'border-l!',
                            'rounded-none!',
                            'shadow-none!',
                            'bg-transparent!',
                            'py-0!',
                            'pr-0!',
                            'pl-4!',
                        ]"
                        cardHeaderClass="hidden"
                        amount="Amount"
                        description="Description"
                        amountClass="text-2xl!"
                        descriptionClass="text-xs!"
                    />
                </div>
            </div>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// Data
const stats = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }]
</script>
