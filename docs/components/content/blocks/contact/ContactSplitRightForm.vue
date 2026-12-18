<template>
    <Section :spacing="SectionSpacing.NONE" :hasSidePadding="false">
        <SectionBody class="grid w-full md:grid-cols-2">
            <div
                :class="[
                    'flex',
                    'flex-col',
                    'gap-6',
                    'py-section-lg',
                    'px-content-side-padding-mobile',
                    'bg-background-neutral-subtlest',
                    'md:pl-16',
                    'md:pr-8',
                ]"
            >
                <Heading
                    title="Title"
                    description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                    headingTag="h2"
                    :size="HeadingSize.LG"
                    :align="Align.LEFT"
                />

                <ul class="flex flex-col gap-3 text-sm text-text-neutral-subtle">
                    <li v-for="item in contactItems" :key="item.icon" class="flex items-center gap-2">
                        <Icon :name="item.icon" iconClass="text-icon-neutral-subtle" />
                        <span>{{ item.text }}</span>
                    </li>
                </ul>
            </div>

            <div
                :class="[
                    'flex',
                    'flex-col',
                    'justify-center',
                    'py-section-lg',
                    'px-content-side-padding-mobile',
                    'md:pl-8',
                    'md:pr-16',
                ]"
            >
                <Form>
                    <FormRow>
                        <InputField
                            id="contact-first-name"
                            v-model="formData.firstName"
                            label="Name"
                            :showOptionalLabel="false"
                            placeholder="Sarah"
                        />
                        <InputField
                            id="contact-last-name"
                            v-model="formData.lastName"
                            label="Last name"
                            :showOptionalLabel="false"
                            placeholder="Wilder"
                        />
                    </FormRow>
                    <FormRow>
                        <InputField
                            id="contact-company"
                            v-model="formData.company"
                            label="Company"
                            :showOptionalLabel="false"
                            placeholder="GreenSource"
                        />
                    </FormRow>
                    <FormRow>
                        <InputField
                            id="contact-email"
                            v-model="formData.email"
                            type="email"
                            label="Email"
                            :showOptionalLabel="false"
                            placeholder="sarah.wilder@greensource.org"
                        />
                    </FormRow>
                    <FormRow>
                        <TextareaField
                            id="contact-message"
                            v-model="formData.message"
                            label="Message"
                            :showOptionalLabel="false"
                            placeholder="Write your message"
                            :maxLength="1000"
                            minHeightClass="min-h-40"
                        />
                    </FormRow>
                    <FormRow>
                        <CheckboxField
                            id="contact-privacy"
                            v-model="formData.acceptPrivacy"
                            label="Accept privacy policy terms"
                            :showOptionalLabel="false"
                        />
                    </FormRow>
                    <FormActions>
                        <ActionButton
                            type="submit"
                            :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                            text="Send email"
                            isMobileFullWidth
                        />
                    </FormActions>
                </Form>
            </div>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const formData = reactive({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    message: '',
    acceptPrivacy: false,
})

// Data
const contactItems = [
    { icon: 'mdi:map-marker-outline', text: 'Location' },
    { icon: 'mdi:at', text: 'Email' },
    { icon: 'mdi:phone-outline', text: 'Phone' },
]
</script>
