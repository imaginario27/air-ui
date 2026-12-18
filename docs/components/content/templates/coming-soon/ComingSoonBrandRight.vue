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
            <div class="flex w-full max-w-md flex-col items-center gap-8 text-center">
                <Heading
                    overtitle="Launching soon"
                    title="Something great is coming"
                    description="We are working hard to launch our new product. Leave your email and be the first to know."
                    headingTag="h1"
                    :size="HeadingSize.SM"
                    :align="Align.CENTER"
                />

                <div class="grid w-full grid-cols-4 gap-3">
                    <div
                        v-for="unit in countdown"
                        :key="unit.label"
                        class="flex flex-col items-center gap-1 rounded-lg bg-background-neutral-subtlest py-3"
                    >
                        <span class="text-2xl font-semibold">{{ unit.value }}</span>
                        <span class="text-xs text-text-neutral-subtle">{{ unit.label }}</span>
                    </div>
                </div>

                <Form class="w-full text-left" @submit="submit">
                    <FormRow>
                        <InputField
                            id="coming-soon-email"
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
                    <FormActions>
                        <ActionButton
                            type="submit"
                            :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                            text="Notify me"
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
const formData = reactive({
    email: '',
})

const countdown = [
    { value: '12', label: 'Days' },
    { value: '08', label: 'Hours' },
    { value: '45', label: 'Minutes' },
    { value: '30', label: 'Seconds' },
]

// Validators
const { formErrors, validateFormFields } = useForm({
    formData,
    requiredFields: ['email'],
    validators: {
        email: validateEmail,
    },
})

// Methods
const submit = () => {
    if (!validateFormFields()) return
}
</script>
