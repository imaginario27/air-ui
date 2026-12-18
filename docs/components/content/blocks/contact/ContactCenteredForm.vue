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

            <Form class="max-w-xl">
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
</script>
