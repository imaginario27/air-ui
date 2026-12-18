<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody :class="['grid', 'items-center', 'gap-12', 'md:grid-cols-2']">
            <div class="flex flex-col gap-6">
                <Heading
                    title="Title"
                    description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                    headingTag="h2"
                    :size="HeadingSize.LG"
                    :align="Align.LEFT"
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
                    <p class="text-sm text-text-neutral-subtle">Privacy policy advise</p>
                </Form>
            </div>

            <div :class="['grid', 'gap-8', 'sm:grid-cols-2']">
                <div v-for="item in items" :key="item.title" class="flex flex-col gap-3">
                    <ContainedIcon
                        :icon="item.icon"
                        :shape="IconContainerShape.SQUARE"
                        :styleType="IconContainerStyleType.FILLED"
                        :color="ColorAccent.SECONDARY_BRAND"
                        :size="IconContainerSize.SM"
                    />

                    <div class="flex flex-col gap-1">
                        <h3 class="text-base font-semibold">
                            {{ item.title }}
                        </h3>
                        <p class="text-base text-text-neutral-subtle">
                            {{ item.description }}
                        </p>
                    </div>

                    <ActionButton
                        :actionType="ButtonActionType.LINK"
                        :styleType="ButtonStyleType.PRIMARY_BRAND_TRANSPARENT"
                        :size="ButtonSize.SM"
                        text="Link text"
                        icon="mdi:arrow-right"
                        :iconPosition="IconPosition.RIGHT"
                        to="#"
                        class="px-0!"
                    />
                </div>
            </div>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const email = ref('')

// Data
const items = [
    { icon: 'mdi:email-fast-outline', title: 'Title', description: 'Description' },
    { icon: 'mdi:newspaper-variant-outline', title: 'Title', description: 'Description' },
]
</script>
