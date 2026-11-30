export const useFormValidationMode = () => {
    const validationMode = ref<FormValidationMode>(FormValidationMode.SUBMIT)
    provide('formValidationMode', validationMode)
    return {
        currentFormValidationMode: validationMode,
    }
}
export const useInjectedValidationMode = () => {
    return inject<Ref<FormValidationMode>>('formValidationMode', ref(FormValidationMode.SUBMIT))
}
