const toastifyOptions = reactive({
    autoClose: 5000,
    position: 'bottom-center',
    theme: 'colored',
    transition: 'slide',
})

export const useToastifyConfig = () => toastifyOptions
