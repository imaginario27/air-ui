<template>
    <transition
        enter-active-class="transition-all duration-300 ease-in-out motion-reduce:transition-none"
        enter-from-class="max-h-0 opacity-0"
        enter-to-class="max-h-96 opacity-100"
        leave-active-class="transition-all duration-300 ease-in-out motion-reduce:transition-none"
        leave-from-class="max-h-96 opacity-100"
        leave-to-class="max-h-0 opacity-0"
    >
        <!-- eslint-disable-next-line vue/require-toggle-inside-transition -- slot content is toggled by the consumer -->
        <div class="overflow-hidden">
            <slot></slot>
        </div>
    </transition>
</template>
