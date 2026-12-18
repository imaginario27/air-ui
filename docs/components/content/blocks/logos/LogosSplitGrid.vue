<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody :class="['grid', 'items-center', 'gap-12', 'md:grid-cols-2']">
            <Heading
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.LEFT"
            />

            <Grid :cols="2" :tabletCols="2" :mobileCols="2" gapClass="gap-x-8 gap-y-10" class="items-center">
                <AppLogo
                    v-for="logo in logos"
                    :key="logo"
                    :src="isDark ? logoDark : logoLight"
                    to=""
                    class="w-full max-w-[120px]"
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
const logos = [1, 2, 3, 4, 5, 6]
</script>
