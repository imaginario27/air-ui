<template>
    <div class="grid w-full md:grid-cols-2">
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
            <div class="flex w-full max-w-md flex-col gap-6">
                <Heading title="Sign up" headingTag="h1" :size="HeadingSize.SM" :align="Align.CENTER" />

                <div class="flex flex-col gap-4">
                    <ActionButton
                        :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                        :iconPosition="IconPosition.LEFT"
                        icon="custom-icon:google-color"
                        text="Sign up with Google"
                        isFullWidth
                    />
                    <TextLineDivider text="Or continue with" />
                </div>

                <Form @submit="submit">
                    <FormRow>
                        <InputField
                            id="signup-first-name"
                            v-model="formData.firstName"
                            v-model:error="formErrors.firstName"
                            :validator="validateField"
                            label="First name"
                            icon="mdi:account-outline"
                            placeholder="Sarah"
                            autocomplete="given-name"
                            required
                            :maxLength="80"
                        />
                        <InputField
                            id="signup-last-name"
                            v-model="formData.lastName"
                            v-model:error="formErrors.lastName"
                            :validator="validateField"
                            label="Last name"
                            icon="mdi:account-outline"
                            placeholder="Wilder"
                            autocomplete="family-name"
                            required
                            :maxLength="80"
                        />
                    </FormRow>
                    <FormRow>
                        <InputField
                            id="signup-email"
                            v-model="formData.email"
                            v-model:error="formErrors.email"
                            :validator="validateEmail"
                            type="email"
                            label="Email"
                            icon="mdi:email-outline"
                            placeholder="sarah.wilder@greensource.org"
                            autocomplete="email"
                            required
                            :maxLength="254"
                        />
                    </FormRow>
                    <FormRow>
                        <InputField
                            id="signup-password"
                            v-model="formData.password"
                            v-model:error="formErrors.password"
                            :validator="validateField"
                            type="password"
                            label="Password"
                            icon="mdi:lock-outline"
                            placeholder="Your password"
                            autocomplete="new-password"
                            required
                            :maxLength="64"
                        />
                        <InputField
                            id="signup-repeat-password"
                            v-model="formData.repeatPassword"
                            v-model:error="formErrors.repeatPassword"
                            :validator="(value) => validatePasswordMatch(formData.password, value)"
                            type="password"
                            label="Repeat password"
                            icon="mdi:lock-outline"
                            placeholder="Repeat your password"
                            autocomplete="new-password"
                            required
                            :maxLength="64"
                        />
                    </FormRow>
                    <FormRow>
                        <SecurePasswordConditions
                            :password="formData.password"
                            :repeatPassword="formData.repeatPassword"
                            :enabledConditions="['length', 'combination', 'specialCharacters']"
                        />
                    </FormRow>
                    <FormActions>
                        <ActionButton
                            :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                            :iconPosition="IconPosition.LEFT"
                            icon="mdi:keyboard-backspace"
                            text="Go back"
                            isFullWidth
                        />
                        <ActionButton
                            type="submit"
                            :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                            text="Create account"
                            isFullWidth
                        />
                    </FormActions>
                </Form>

                <p class="text-center text-sm text-text-neutral-subtle">
                    Already have an account?
                    <NavLink text="Login" to="#" />
                </p>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
// States
const formData = reactive({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    repeatPassword: '',
})

// Validators
const { formErrors, validateFormFields } = useForm({
    formData,
    requiredFields: ['firstName', 'lastName', 'email', 'password', 'repeatPassword'],
    validators: {
        firstName: validateField,
        lastName: validateField,
        email: validateEmail,
        password: validateField,
        repeatPassword: (value) => validatePasswordMatch(formData.password, value),
    },
})

// Methods
const submit = () => {
    if (!validateFormFields()) return
}
</script>
