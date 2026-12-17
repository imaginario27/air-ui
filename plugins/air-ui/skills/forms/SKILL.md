---
name: forms
description: Build or change forms with AirUI in a Nuxt project: Form and field components, validation with useForm and the validators of air-ui-utils, error messages, reset and submit. Use when the user asks for a form, a login or signup screen, field validation, or edits a form that uses AirUI fields.
---

# Building forms with AirUI

Take the exact props from the installed version, not from memory: `get_installed_component_api` for each component and `get_installed_util` for each validator.

## Pieces

- **Layout**: `Form`, `FormRow`, `FormFieldGroup`, `FormActions` (folder `forms/`).
- **Fields** (folder `forms/fields/`): `InputField`, `TextareaField`, `SelectField`, `NumberField`, `DatePickerField`, `TimePickerField`, `SearchField`, `ComboboxField`, `TagsField`, `FileUploadField`, `CheckboxField`, `RadioField`, `SwitchField`, among others. Use `list_installed_components` with `category: "forms"` for the full list in the installed version.
- **Validation**: the `useForm` composable plus validators from `air-ui-utils` (`validateEmail`, `validateUrl`, `validatePasswordMatch`, `validateDateRange`, `validateBooleanField`, `validateArrayField`).

## Pattern

1. Declare the data as a reactive object and call `useForm({ formData, requiredFields, validators?, requiredFieldMessage?, validateOn? })`. It returns `formErrors`, `validateFormFields`, `validateField` and `resetForm`.
2. Bind each field with `v-model="formData.<name>"` and `v-model:error="formErrors.<name>"`. Nested paths work (`address.city`).
3. A field listed in `requiredFields` without a validator is required (empty string, `null` and `undefined` fail). To check the format, add a validator for that path: `validators: { email: (value) => validateEmail(value) }`. A validator returns the error text or `null`, and it replaces the required check. `validateEmail` returns the required message itself when the value is empty; read the signature of each validator with `get_installed_util` to see what it covers.
4. `validateOn` takes a `FormValidationMode` member (`SUBMIT` by default, or `BLUR`). After a failed submit, fields validate on blur.
5. On submit, call `validateFormFields()`: it returns `true` when valid. Call `resetForm()` to clear data and errors.

```vue
<template>
    <Form @submit="onSubmit">
        <InputField
            id="email"
            v-model="formData.email"
            v-model:error="formErrors.email"
            label="Email"
        />
        <FormActions>
            <ActionButton type="submit" text="Send" :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED" />
        </FormActions>
    </Form>
</template>

<script setup lang="ts">
const formData = reactive({ email: '' })

const { formErrors, validateFormFields, resetForm } = useForm({
    formData,
    requiredFields: ['email'],
    validators: { email: (value) => validateEmail(value) },
    validateOn: FormValidationMode.SUBMIT,
})

const onSubmit = () => {
    if (!validateFormFields()) return
    // send formData
    resetForm()
}
</script>
```

Check the example against the installed API before using it: prop names such as `id` and `label` can differ between versions. `Form` renders a `<form>`, prevents the native submit and emits `submit` and `reset`, so `@submit="onSubmit"` is enough.

## Rules

- Do not import any of these names, they are auto-imported.
- Bind enum members (`FormValidationMode.SUBMIT`, `ButtonStyleType.PRIMARY_BRAND_FILLED`), never strings.
- Error texts come from `useUtilsConfig().validation`; to change the wording for the whole app, set it there instead of passing messages to every validator.
- Use semantic color tokens only. Do not style errors with raw colors: the fields already render them.
