<template>
    <Footer>
        <div class="flex w-full flex-col gap-10">
            <div class="flex max-w-xl flex-col gap-4">
                <AppLogo :src="isDark ? logoDark : logoLight" to="" class="w-24" />
                <p class="text-sm text-text-neutral-subtle">
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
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

            <div :class="['grid', 'gap-8', 'grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3']">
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

                <div class="flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
                    <span class="text-sm font-semibold">Title</span>
                    <p class="text-sm text-text-neutral-subtle">Sed ut perspiciatis unde omnis iste natus error.</p>
                    <Form class="gap-2!">
                        <FormRow>
                            <InputField
                                id="footer-newsletter-email"
                                type="email"
                                icon="mdi:at"
                                placeholder="Enter your email"
                                ariaLabel="Email"
                                v-model="email"
                                class="w-full"
                            />
                            <ActionButton
                                type="submit"
                                :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                                text="Subscribe"
                                class="w-full md:w-auto"
                            />
                        </FormRow>
                        <p class="text-xs text-text-neutral-subtle">Privacy policy advise</p>
                    </Form>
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

// States
const email = ref('')

// Data
const columns = [1, 2]
const items = [1, 2, 3, 4]
const socials = ['mdi:linkedin', 'mdi:twitter', 'mdi:github', 'mdi:facebook']
</script>
