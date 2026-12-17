<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody class="items-center gap-6">
            <Heading
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.CENTER"
                class="max-w-2xl"
            />

            <div class="flex flex-col items-center gap-2">
                <div class="flex items-center gap-3">
                    <InputField
                        id="newsletter-email"
                        type="email"
                        icon="mdi:at"
                        placeholder="Enter your email"
                        ariaLabel="Email"
                        v-model="email"
                        class="w-full max-w-72"
                    />
                    <ActionButton :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED" text="Subscribe" />
                </div>
                <p class="text-sm text-text-neutral-subtle">Privacy policy advise</p>
            </div>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const email = ref('')
</script>
