<template>
    <td
        ref="cell"
        :class="[
            'px-4',
            'py-3',
            'text-text-default',
            'align-top',
            (isCodeOnly() || hasOnlyCode) && 'w-[1%] whitespace-nowrap',
        ]"
    >
        <slot />
    </td>
</template>

<script setup lang="ts">
import { Comment, Fragment, Text, type VNode } from 'vue'

const slots = useSlots()
const cell = ref<HTMLElement | null>(null)
const hasOnlyCode = ref(false)

// Flattens fragments (v-for, templates) and drops whitespace-only text and comments
const flatten = (nodes: VNode[] = []): VNode[] =>
    nodes.flatMap((node) => {
        if (node.type === Fragment) return flatten(node.children as VNode[])
        if (node.type === Comment) return []
        if (node.type === Text && !String(node.children ?? '').trim()) return []
        return [node]
    })

const isCode = (node: VNode) =>
    node.type === 'code' || (typeof node.type === 'object' && (node.type as { __name?: string }).__name === 'ProseCode')

// A cell that only holds inline code (tokens, values, names) fits its content and never wraps.
// Used for cells rendered by the docs tables, where the slot holds ProseCode vnodes.
const isCodeOnly = () => {
    const nodes = flatten(slots.default?.())
    return nodes.length > 0 && nodes.every(isCode)
}

// Markdown cells render `ProseCode` as an async component whose name cannot be read from the vnode,
// so after mounting the rendered DOM is checked instead.
onMounted(() => {
    const nodes = Array.from(cell.value?.childNodes ?? []).filter(
        (node) => node.nodeType === Node.ELEMENT_NODE || (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()),
    )
    hasOnlyCode.value = nodes.length > 0 && nodes.every((node) => node.nodeName === 'CODE')
})
</script>
