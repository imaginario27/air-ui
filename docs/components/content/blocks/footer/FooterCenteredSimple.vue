<template>
    <Footer>
        <div class="flex w-full flex-col items-center gap-8 text-center">
            <nav>
                <ul class="flex flex-wrap justify-center gap-x-6 gap-y-3">
                    <li v-for="item in items" :key="item">
                        <NuxtLink to="#" class="text-sm transition-colors hover:text-text-primary-brand-hover">
                            Menu item
                        </NuxtLink>
                    </li>
                </ul>
            </nav>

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

            <Divider />

            <span class="text-sm text-text-neutral-subtle">© Year [Company name]. All rights reserved.</span>
        </div>
    </Footer>
</template>
<script setup lang="ts">
// Data
const items = [1, 2, 3, 4, 5, 6]
const socials = ['mdi:linkedin', 'mdi:twitter', 'mdi:github', 'mdi:facebook']
</script>
