<template>
    <Footer>
        <div class="flex w-full flex-col items-center justify-between gap-4 sm:flex-row">
            <span class="text-sm text-text-neutral-subtle">© Year [Company name]. All rights reserved.</span>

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
    </Footer>
</template>
<script setup lang="ts">
// Data
const socials = ['mdi:linkedin', 'mdi:twitter', 'mdi:github', 'mdi:facebook']
</script>
