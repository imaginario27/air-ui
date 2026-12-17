<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody :class="['grid', 'gap-8', 'sm:grid-cols-3']">
            <MetricCard
                v-for="stat in stats"
                :key="stat.id"
                :class="['border-0!', 'shadow-none!', 'bg-transparent!', 'p-0!']"
                cardHeaderClass="hidden"
                amount="Amount"
                description="Description"
                cardBodyClass="items-center text-center"
            />
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// Data
const stats = [{ id: 1 }, { id: 2 }, { id: 3 }]
</script>
