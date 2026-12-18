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
            <div class="flex w-full max-w-sm flex-col gap-6">
                <Heading title="Login" headingTag="h1" :size="HeadingSize.SM" :align="Align.CENTER" />

                <div class="flex flex-col gap-4">
                    <ActionButton
                        :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                        :iconPosition="IconPosition.LEFT"
                        icon="custom-icon:google-color"
                        text="Login with Google"
                        isFullWidth
                    />
                    <TextLineDivider text="Or continue with" />
                </div>

                <Form @submit="submit">
                    <FormRow>
                        <InputField
                            id="login-email"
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
                            id="login-password"
                            v-model="formData.password"
                            v-model:error="formErrors.password"
                            :validator="validateField"
                            type="password"
                            label="Password"
                            icon="mdi:lock-outline"
                            placeholder="Your password"
                            linkText="Forgot your password?"
                            linkUrl="#"
                            autocomplete="current-password"
                            required
                            :maxLength="64"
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
                            text="Login"
                            isFullWidth
                        />
                    </FormActions>
                </Form>

                <p class="text-center text-sm text-text-neutral-subtle">
                    Don't have an account yet?
                    <NavLink text="Sign up" to="#" />
                </p>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
// States
const formData = reactive({
    email: '',
    password: '',
})

// Validators
const { formErrors, validateFormFields } = useForm({
    formData,
    requiredFields: ['email', 'password'],
    validators: {
        email: validateEmail,
        password: validateField,
    },
})

// Methods
const submit = () => {
    if (!validateFormFields()) return
}
</script>
