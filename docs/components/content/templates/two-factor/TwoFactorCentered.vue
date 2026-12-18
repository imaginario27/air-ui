<template>
    <div
        :class="[
            'flex',
            'flex-col',
            'w-full',
            'items-center',
            'justify-center',
            'gap-8',
            'px-content-side-padding-mobile',
            'py-section-lg',
            'min-h-screen',
            'bg-[url(/images/auth-bg.jpg)]',
            'bg-cover',
            'bg-center',
        ]"
    >
        <img src="/images/logo/air-ui-logo-white.svg" alt="AirUI" class="h-12" />

        <Card class="w-full max-w-lg !py-10">
            <CardBody class="items-center">
                <div class="flex w-full max-w-sm flex-col items-center gap-6">
                    <Heading
                        title="Two-factor authentication"
                        description="Enter the 6-digit code from your authenticator app."
                        headingTag="h1"
                        :size="HeadingSize.SM"
                        :align="Align.CENTER"
                    />

                    <Form @submit="submit">
                        <FormRow class="justify-center">
                            <PinField
                                id="two-factor-code"
                                v-model="formData.code"
                                v-model:error="formErrors.code"
                                :validator="validateField"
                                :length="6"
                                :size="InputSize.LG"
                                otp
                                required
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
                        </FormActions>
                    </Form>

                    <p class="text-center text-sm text-text-neutral-subtle">
                        Lost access to your device?
                        <NavLink text="Use a recovery code" to="#" />
                    </p>
                </div>
            </CardBody>
        </Card>
    </div>
</template>

<script setup lang="ts">
// States
const formData = reactive({
    code: '',
})

// Validators
const { formErrors, validateFormFields } = useForm({
    formData,
    requiredFields: ['code'],
    validators: {
        code: validateField,
    },
})

// Methods
const submit = () => {
    if (!validateFormFields()) return
}

// Verify automatically once the whole code is entered
watch(
    () => formData.code,
    (code) => {
        if (code.length === 6) submit()
    },
)
</script>
