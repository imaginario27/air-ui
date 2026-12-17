---
name: modal-architecture
description: Enforce the AirUI modal composition (ModalDialog > ModalContent > ModalHeaderGroup / content / ModalActions) and the use of Info, Danger and Success modal variants. Use whenever building or editing a modal, a confirmation dialog or a form inside a modal.
---

# modal-architecture

Canonical reference: `docs/content/docs/components/modal-dialog.md` (`## Architecture`, `## Components`). Components live in `packages/air-ui-ds/components/modals/`.

## Structure

```vue
<ModalDialog v-model="showModal" id="contact-modal">
    <ModalContent>
        <ModalHeaderGroup>
            <ModalTitle title="Contact us" />
            <ModalDescription>Short supporting text.</ModalDescription>
        </ModalHeaderGroup>

        <!-- body: content, or <Form> with FormRow / FormActions -->

        <ModalActions>
            <ActionButton text="Cancel" @click="showModal = false" />
            <ActionButton text="Confirm" :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED" />
        </ModalActions>
    </ModalContent>
</ModalDialog>
```

## Rules

1. Check the variants first: `InfoModalDialog`, `DangerModalDialog` and `SuccessModalDialog` already include title, description and actions through props. Use them for confirmations and notices instead of composing the same layout by hand.
2. For custom modals, `ModalDialog` is the root and its content goes inside a single `ModalContent`.
3. Heading: `ModalHeaderGroup` wraps `ModalTitle` + `ModalDescription`. Use `ModalHeadings` only when there is more than one title (`ModalTitle` + `ModalSubtitle`).
4. Actions go in `ModalActions` as the last child. Do not use it when the body is a `Form`: the buttons then go in `FormActions` (see `form-architecture`).
5. Visibility is controlled with `v-model` (or `:modelValue` + `@update:modelValue`) and a unique `id`. Do not toggle it with `v-if` on the dialog.
6. No raw `<h2>`/`<p>` for the heading; use the Modal* components.

## Checklist before finishing

- [ ] A variant was considered before a custom modal.
- [ ] One `ModalContent` inside `ModalDialog`.
- [ ] Heading via `ModalHeaderGroup`; actions via `ModalActions` or `FormActions`.
- [ ] `v-model` and unique `id`.
