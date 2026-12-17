<template>
    <Footer>
        <div class="flex w-full flex-col gap-10">
            <div class="flex flex-col gap-10 lg:flex-row lg:justify-between">
                <div class="flex max-w-xs flex-col gap-4">
                    <AppLogo :src="isDark ? logoDark : logoLight" to="" class="w-24" />
                    <p class="text-sm text-text-neutral-subtle">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
                        laudantium.
                    </p>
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

                <div :class="['grid', 'flex-1', 'gap-8', 'grid-cols-1', 'sm:grid-cols-3', 'lg:pl-16']">
                    <div v-for="column in columns" :key="column" class="flex flex-col gap-3">
                        <span class="text-sm font-semibold">Title</span>
                        <NuxtLink
                            v-for="item in items"
                            :key="item"
                            to="#"
                            class="text-sm text-text-neutral-subtle transition-colors hover:text-text-primary-brand-hover"
                        >
                            Menu item
                        </NuxtLink>
                    </div>
                </div>
            </div>

            <Divider />

            <span class="text-sm text-text-neutral-subtle">© Year [Company name]. All rights reserved.</span>
        </div>
    </Footer>
</template>
<script setup lang="ts">
// Imports
import logoLight from '@/public/images/logo/air-ui-logo-monochrome.svg?raw'
import logoDark from '@/public/images/logo/air-ui-logo-white.svg?raw'

// Composables
const darkModeStore = useDarkMode()
const { isDark } = darkModeStore

// Data
const columns = [1, 2, 3]
const items = [1, 2, 3, 4]
const socials = ['mdi:linkedin', 'mdi:twitter', 'mdi:github', 'mdi:facebook']
</script>
