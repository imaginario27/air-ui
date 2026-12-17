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

            <Grid :cols="5" :tabletCols="3" :mobileCols="2" gapClass="gap-8" class="items-center">
                <AppLogo
                    v-for="logo in logos"
                    :key="logo"
                    :src="isDark ? logoDark : logoLight"
                    to=""
                    class="mx-auto w-full max-w-[120px]"
                />
            </Grid>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// Imports
import logoLight from '@/public/images/logo/air-ui-logo-monochrome.svg?raw'
import logoDark from '@/public/images/logo/air-ui-logo-white.svg?raw'

// Composables
const darkModeStore = useDarkMode()
const { isDark } = darkModeStore

// Data
const logos = [1, 2, 3, 4, 5]
</script>
