<template>
    <div class="grid w-full md:grid-cols-2">
        <div
            :class="[
                'flex',
                'flex-col',
                'items-center',
                'justify-center',
                'gap-8',
                'px-content-side-padding-mobile',
                'py-section-lg',
            ]"
        >
            <img src="/images/logo/air-ui-logo-color.svg" alt="AirUI" class="h-10 md:hidden" />
            <div class="flex w-full max-w-sm flex-col gap-6">
                <div class="flex justify-center">
                    <CircleStepper v-model="currentStep" :steps="3" />
                </div>

                <Heading
                    title="Welcome to AirUI"
                    description="Tell us a bit about you to set up your workspace. You can change this later."
                    headingTag="h1"
                    :size="HeadingSize.SM"
                    :align="Align.CENTER"
                />

                <Form @submit="submit">
                    <FormRow>
                        <InputField
                            id="welcome-workspace"
                            v-model="formData.workspace"
                            v-model:error="formErrors.workspace"
                            :validator="validateField"
                            label="Workspace name"
                            icon="mdi:domain"
                            placeholder="GreenSource"
                            required
                            :maxLength="80"
                        />
                    </FormRow>
                    <FormRow>
                        <SelectField
                            id="welcome-role"
                            v-model="formData.role"
                            v-model:error="formErrors.role"
                            :validator="validateField"
                            label="Your role"
                            placeholder="Select your role"
                            :options="roleOptions"
                            required
                        />
                    </FormRow>
                    <FormRow>
                        <SelectField
                            id="welcome-team-size"
                            v-model="formData.teamSize"
                            label="Team size"
                            placeholder="How many people are on your team?"
                            :options="teamSizeOptions"
                        />
                    </FormRow>
                    <FormActions>
                        <ActionButton
                            :styleType="ButtonStyleType.NEUTRAL_TRANSPARENT"
                            text="Skip for now"
                            isFullWidth
                        />
                        <ActionButton
                            type="submit"
                            :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                            text="Continue"
                            isFullWidth
                        />
                    </FormActions>
                </Form>
            </div>
        </div>

        <div
            :class="[
                'hidden',
                'items-center',
                'justify-center',
                'md:flex',
                'bg-[url(/images/auth-bg.jpg)]',
                'bg-cover',
                'bg-center',
                'md:min-h-screen',
            ]"
        >
            <img src="/images/logo/air-ui-logo-white.svg" alt="AirUI" class="h-12" />
        </div>
    </div>
</template>
<script setup lang="ts">
// States
const currentStep = ref(1)
const formData = reactive({
    workspace: '',
    role: '',
    teamSize: '',
})

const roleOptions: SelectOption[] = [
    { value: 'designer', text: 'Designer' },
    { value: 'developer', text: 'Developer' },
    { value: 'product-manager', text: 'Product manager' },
    { value: 'founder', text: 'Founder' },
    { value: 'other', text: 'Other' },
]

const teamSizeOptions: SelectOption[] = [
    { value: '1', text: 'Just me' },
    { value: '2-10', text: '2-10 people' },
    { value: '11-50', text: '11-50 people' },
    { value: '51+', text: '51+ people' },
]

// Validators
const { formErrors, validateFormFields } = useForm({
    formData,
    requiredFields: ['workspace', 'role'],
    validators: {
        workspace: validateField,
        role: validateField,
    },
})

// Methods
const submit = () => {
    if (!validateFormFields()) return
}
</script>
