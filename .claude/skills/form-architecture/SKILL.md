---
name: form-architecture
description: Enforce the AirUI Form and DataDetails composition (Form > FormRow / FormFieldGroup / FormActions > *Field, DataDetails > DataDetailsRow / DataDetailsFieldGroup / DataDetailsActions > DataField). Use whenever building or editing a form, a read-only details view, a form inside a modal or drawer, or any *Field usage.
---

# form-architecture

Canonical references: `docs/content/docs/components/form.md` and `data-details.md` (`## Architecture`). Components live in `packages/air-ui-ds/components/forms/`, fields in `forms/fields/`.

## Editable form

```vue
<Form @submit="handleSubmit" @reset="resetForm">
    <FormRow>
        <InputField id="full-name" v-model="formData.fullName" v-model:error="formErrors.fullName" label="Full name" required :validator="validateField" />
    </FormRow>

    <FormFieldGroup title="Additional information">
        <FormRow>
            <InputField id="phone" v-model="formData.phone" label="Phone" />
            <InputField id="address" v-model="formData.address" label="Address" />
        </FormRow>
    </FormFieldGroup>

    <FormActions>
        <ActionButton type="submit" text="Submit" :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED" />
        <ActionButton type="reset" text="Reset" />
    </FormActions>
</Form>
```

## Read-only details

`DataDetails` mirrors `Form`: `DataDetails` > `DataDetailsRow` (holds `DataField`), optional `DataDetailsFieldGroup` with a title, optional `DataDetailsActions`. Separate rows with `<Divider hide-on-mobile />`.

## Rules

1. `Form` is the root. Fields never sit directly in `Form`: every `*Field` is inside a `FormRow`. Two fields side by side share one `FormRow` (they stack on mobile).
2. Group related rows with `FormFieldGroup` (`title`, `headingTag`), never a hand-made heading + div.
3. Buttons go in `FormActions` as its last child: submit first, then reset/cancel. `reverseOnMobile` is on by default.
4. Each field needs a unique `id`, `v-model`, and `v-model:error` when validated. Validation state comes from `useForm({ formData, requiredFields, validators })` (`formErrors`, `resetForm`, `validateFormFields`). Do not hand-roll error refs.
5. Use the existing `*Field` components (`InputField`, `SelectField`, `TextareaField`, …). Do not build fields from raw `<input>`.
6. The same structure applies inside `ModalDialog` and `Drawer`: `Form` goes inside `ModalContent`, never replaced by loose fields.
7. Read-only data uses `DataDetails` + `DataField`, not disabled `InputField`s.

## Checklist before finishing

- [ ] Every field wrapped in `FormRow` (or `DataDetailsRow` for details).
- [ ] Actions in `FormActions` / `DataDetailsActions`.
- [ ] Unique ids, `v-model:error` bound where a validator exists.
- [ ] Validation via `useForm`.
