<template>
    <div role="img" :aria-label="alt" :class="['relative w-full', colorClass]" :style="color ? maskStyle : undefined">
        <img :src="dataUri" alt="" aria-hidden="true" :class="['block w-full h-auto', color && 'invisible']" />
    </div>
</template>

<script setup lang="ts">
// The SVG is never injected as markup: it is loaded as an image (data URI), so scripts and
// event handlers inside it cannot run. With `color`, the image is used as a CSS mask over
// `currentColor`, which repaints the whole shape with a single color.
const props = defineProps({
    src: {
        type: String as PropType<string>,
        required: true,
    },
    alt: {
        type: String as PropType<string>,
        default: 'Vector image',
    },
    color: {
        type: String as PropType<string>,
        default: '',
    },
})

// Strip fixed dimensions so the SVG scales with its container, and make sure it
// declares the SVG namespace (required when an SVG is loaded as an image).
const processedSvg = computed(() => {
    let svg = props.src.replace(/width="\d+"/g, '').replace(/height="\d+"/g, '')

    if (!/<svg[^>]*\sxmlns=/.test(svg)) {
        svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')
    }

    return svg
})

const dataUri = computed(() => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(processedSvg.value)}`)

// Only the alpha channel of the image is used, so every filled area takes `currentColor`
const maskStyle = computed(() => {
    const mask = `url("${dataUri.value}") center / 100% 100% no-repeat`
    return { backgroundColor: 'currentColor', mask, WebkitMask: mask }
})

// Apply color class if defined
const colorClass = computed(() => props.color || '')
</script>
