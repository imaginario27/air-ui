<template>
    <ol :class="['relative', 'flex', 'flex-col', 'list-none', 'p-0', 'm-0']">
        <li v-for="(item, index) in items" :key="`timeline-item-${index}`">
            <VerticalStep
                :title="item.title"
                :metaTitle="item.date"
                :description="item.description"
                :stepType="StepIndicatorType.ICON"
                :stepIcon="item.icon"
                :stepStatus="item.status ?? StepStatus.NONE"
                :stepSize="size"
                :step="index + 1"
                :isLast="index === items.length - 1"
                :hasStepperGap
                :showLine
            >
                <slot name="item" :item="item" :index="index" />
            </VerticalStep>
        </li>
    </ol>
</template>

<script setup lang="ts">
// Props
defineProps({
    items: {
        type: Array as PropType<TimelineItem[]>,
        default: () => [],
    },
    size: {
        type: String as PropType<StepIndicatorSize>,
        default: StepIndicatorSize.SM,
        validator: (value: StepIndicatorSize) => Object.values(StepIndicatorSize).includes(value),
    },
    hasStepperGap: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    showLine: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
})
</script>
