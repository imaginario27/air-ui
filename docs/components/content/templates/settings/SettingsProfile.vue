<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionHeader>
            <Heading
                title="Settings"
                description="Manage your account, security, notifications, billing and team."
                headingTag="h1"
                :size="HeadingSize.SM"
            />
        </SectionHeader>

        <SectionBody>
            <TabsContainer>
                <TabBar v-model="activeTabIndex" :tabs />

                <TabContent>
                    <div class="flex flex-col gap-6">
                        <Card class="shadow-xs!">
                            <CardHeader>
                                <CardTitle title="Profile" />
                            </CardHeader>
                            <CardBody>
                                <div class="flex flex-col items-center gap-4 sm:flex-row">
                                    <Avatar :size="AvatarSize.XXL" displayName="Sarah Wilder" />
                                    <div class="flex flex-col gap-3 text-center sm:text-left">
                                        <p class="text-sm text-text-neutral-subtle">PNG or JPG, up to 2 MB.</p>
                                        <div class="flex justify-center gap-3 sm:justify-start">
                                            <ActionButton
                                                :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                                                :size="ButtonSize.SM"
                                                :iconPosition="IconPosition.LEFT"
                                                icon="mdi:upload"
                                                text="Upload photo"
                                            />
                                            <ActionButton
                                                :styleType="ButtonStyleType.DELETE_TRANSPARENT"
                                                :size="ButtonSize.SM"
                                                text="Remove"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <Form @submit="submit">
                                    <FormFieldGroup title="Personal information">
                                        <FormRow>
                                            <InputField
                                                id="profile-first-name"
                                                v-model="formData.firstName"
                                                v-model:error="formErrors.firstName"
                                                :validator="validateField"
                                                label="Name"
                                                placeholder="Sarah"
                                                required
                                                :maxLength="80"
                                            />
                                            <InputField
                                                id="profile-last-name"
                                                v-model="formData.lastName"
                                                v-model:error="formErrors.lastName"
                                                :validator="validateField"
                                                label="Last name"
                                                placeholder="Wilder"
                                                required
                                                :maxLength="80"
                                            />
                                        </FormRow>
                                        <FormRow>
                                            <InputField
                                                id="profile-email"
                                                v-model="formData.email"
                                                v-model:error="formErrors.email"
                                                :validator="validateEmail"
                                                type="email"
                                                label="Email"
                                                icon="mdi:email-outline"
                                                placeholder="sarah.wilder@greensource.org"
                                                required
                                                :maxLength="254"
                                            />
                                        </FormRow>
                                        <FormRow>
                                            <TextareaField
                                                id="profile-bio"
                                                v-model="formData.bio"
                                                label="Bio"
                                                placeholder="Tell us a bit about yourself"
                                                :maxLength="400"
                                            />
                                        </FormRow>
                                    </FormFieldGroup>

                                    <FormFieldGroup title="Preferences">
                                        <FormRow>
                                            <SelectField
                                                id="profile-language"
                                                v-model="formData.language"
                                                label="Language"
                                                :options="languageOptions"
                                                placeholder="Select a language"
                                            />
                                            <SelectField
                                                id="profile-timezone"
                                                v-model="formData.timezone"
                                                label="Timezone"
                                                :options="timezoneOptions"
                                                placeholder="Select a timezone"
                                            />
                                        </FormRow>
                                    </FormFieldGroup>

                                    <FormActions>
                                        <ActionButton
                                            type="submit"
                                            :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                                            text="Save changes"
                                        />
                                        <ActionButton
                                            type="reset"
                                            :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                                            text="Cancel"
                                        />
                                    </FormActions>
                                </Form>
                            </CardBody>
                        </Card>

                        <Card class="shadow-xs!">
                            <CardHeader>
                                <CardTitle title="Delete account" />
                            </CardHeader>
                            <CardBody>
                                <p class="text-sm text-text-neutral-subtle">
                                    Permanently delete your account and all of its data. This action cannot be undone.
                                </p>
                            </CardBody>
                            <CardFooter>
                                <CardActions>
                                    <ActionButton :styleType="ButtonStyleType.DELETE_FILLED" text="Delete account" />
                                </CardActions>
                            </CardFooter>
                        </Card>
                    </div>
                </TabContent>
            </TabsContainer>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const activeTabIndex = ref(0)

const tabs: TabItem[] = [
    { text: 'Profile', icon: 'mdi:account-outline' },
    { text: 'Security', icon: 'mdi:shield-lock-outline' },
    { text: 'Notifications', icon: 'mdi:bell-outline' },
    { text: 'Billing', icon: 'mdi:credit-card-outline' },
    { text: 'Team', icon: 'mdi:account-group-outline' },
]

const formData = reactive({
    firstName: 'Sarah',
    lastName: 'Wilder',
    email: 'sarah.wilder@greensource.org',
    bio: '',
    language: 'en',
    timezone: 'europe-madrid',
})

const languageOptions: SelectOption[] = [
    { value: 'en', text: 'English' },
    { value: 'es', text: 'Spanish' },
    { value: 'de', text: 'German' },
]

const timezoneOptions: SelectOption[] = [
    { value: 'europe-madrid', text: 'Madrid (GMT+1)' },
    { value: 'europe-london', text: 'London (GMT+0)' },
    { value: 'america-new-york', text: 'New York (GMT-5)' },
]

// Validators
const { formErrors, validateFormFields } = useForm({
    formData,
    requiredFields: ['firstName', 'lastName', 'email'],
    validators: {
        firstName: validateField,
        lastName: validateField,
        email: validateEmail,
    },
})

// Methods
const submit = () => {
    if (!validateFormFields()) return
}
</script>
