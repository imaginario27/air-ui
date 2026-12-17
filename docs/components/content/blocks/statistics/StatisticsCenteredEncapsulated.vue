<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody class="items-center gap-10">
            <Heading
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.CENTER"
                class="max-w-2xl"
            />

            <div
                :class="[
                    'grid',
                    'gap-8',
                    'w-full',
                    'grid-cols-2',
                    'md:grid-cols-4',
                    'p-8',
                    'rounded-lg',
                    'bg-background-neutral-subtlest',
                ]"
            >
                <MetricCard
                    v-for="stat in stats"
                    :key="stat.id"
                    :class="['border-0!', 'shadow-none!', 'bg-transparent!', 'p-0!']"
                    cardHeaderClass="hidden"
                    amount="Amount"
                    description="Description"
                    amountClass="text-2xl!"
                    descriptionClass="text-xs!"
                    cardBodyClass="items-center text-center"
                />
            </div>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// Data
const stats = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }]
</script>
