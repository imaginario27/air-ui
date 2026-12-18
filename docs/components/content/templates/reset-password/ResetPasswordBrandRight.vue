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
            <div class="flex w-full max-w-sm flex-col items-center gap-6">
                <Heading
                    title="Reset password"
                    description="Choose a new password for your account."
                    headingTag="h1"
                    :size="HeadingSize.SM"
                    :align="Align.CENTER"
                />

                <Form @submit="submit">
                    <FormRow>
                        <InputField
                            id="reset-password-new"
                            v-model="formData.password"
                            v-model:error="formErrors.password"
                            :validator="validateField"
                            type="password"
                            label="New password"
                            icon="mdi:lock-outline"
                            placeholder="Your new password"
                            autocomplete="new-password"
                            required
                            :maxLength="64"
                        />
                    </FormRow>
                    <FormRow>
                        <InputField
                            id="reset-password-repeat"
                            v-model="formData.repeatPassword"
                            v-model:error="formErrors.repeatPassword"
                            :validator="(value) => validatePasswordMatch(formData.password, value)"
                            type="password"
                            label="Repeat password"
                            icon="mdi:lock-outline"
                            placeholder="Repeat your new password"
                            autocomplete="new-password"
                            required
                            :maxLength="64"
                        />
                    </FormRow>
                    <FormRow>
                        <SecurePasswordConditions
                            :password="formData.password"
                            :repeatPassword="formData.repeatPassword"
                        />
                    </FormRow>
                    <FormActions>
                        <ActionButton
                            type="submit"
                            :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                            text="Reset password"
                            isFullWidth
                        />
                    </FormActions>
                </Form>

                <p class="text-center text-sm text-text-neutral-subtle">
                    Changed your mind?
                    <NavLink text="Back to login" to="#" />
                </p>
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
const formData = reactive({
    password: '',
    repeatPassword: '',
})

// Validators
const { formErrors, validateFormFields } = useForm({
    formData,
    requiredFields: ['password', 'repeatPassword'],
    validators: {
        password: validateField,
        repeatPassword: (value) => validatePasswordMatch(formData.password, value),
    },
})

// Methods
const submit = () => {
    if (!validateFormFields()) return
}
</script>
