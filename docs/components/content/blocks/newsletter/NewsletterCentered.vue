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

            <Form class="max-w-md gap-2!">
                <FormRow>
                    <InputField
                        id="newsletter-email"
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
                <p class="text-sm text-text-neutral-subtle text-center">Privacy policy advise</p>
            </Form>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const email = ref('')
</script>
