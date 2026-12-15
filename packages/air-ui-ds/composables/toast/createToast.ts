// Builds the `$toast` object: same shape as vue3-toastify's `toast`, routed at call time to the driver
// selected in `useDSConfig().toast.driver`. Anything not implemented by the built-in driver
// (`update`, `promise`, `POSITION`, ...) falls through to vue3-toastify.
const nativeThemes: Record<string, string> = { bold: 'colored', soft: 'light' }

// `toastClass` is the DS name of vue3-toastify's `toastClassName`
const toNativeOptions = (options?: ToastOptions) => {
    if (!options) return options

    const { toastClass, ...rest } = options
    const native: Record<string, unknown> = { ...rest }
    if (rest.theme && nativeThemes[rest.theme]) native.theme = nativeThemes[rest.theme]
    if (toastClass) native.toastClassName = toastClass

    return native
}

export const createToast = ({
    getDriver,
    toastify,
    ds,
}: {
    getDriver: () => ToastDriver
    toastify: ToastifyLike
    ds: DSToastApi
}): ToastifyLike => {
    const isDesignSystem = () => getDriver() === ToastDriver.DESIGN_SYSTEM

    const dispatch = (type: ToastType, content: ToastContent, options?: ToastOptions) => {
        if (isDesignSystem()) return ds.show(type, content, options)
        const nativeOptions = toNativeOptions(options) as ToastOptions
        return type === ToastType.DEFAULT ? toastify(content, nativeOptions) : toastify[type]!(content, nativeOptions)
    }

    const facade = ((content: ToastContent, options?: ToastOptions) =>
        dispatch((options?.type as ToastType) ?? ToastType.DEFAULT, content, options)) as ToastifyLike

    facade.success = (content: ToastContent, options?: ToastOptions) => dispatch(ToastType.SUCCESS, content, options)
    facade.error = (content: ToastContent, options?: ToastOptions) => dispatch(ToastType.ERROR, content, options)
    facade.warning = (content: ToastContent, options?: ToastOptions) => dispatch(ToastType.WARNING, content, options)
    facade.info = (content: ToastContent, options?: ToastOptions) => dispatch(ToastType.INFO, content, options)

    facade.remove = (id?: string | number) => (isDesignSystem() ? ds.remove(id) : toastify.remove(id))
    facade.clearAll = () => (isDesignSystem() ? ds.clearAll() : toastify.clearAll())
    facade.isActive = (id: string | number) => (isDesignSystem() ? ds.isActive(id) : toastify.isActive(id))

    return new Proxy(facade, {
        get: (target, property, receiver) =>
            property in target ? Reflect.get(target, property, receiver) : Reflect.get(toastify, property),
    })
}
