const openModals: symbol[] = []

export const useModalStack = () => {
    const id = Symbol('modal')

    const push = () => {
        if (!openModals.includes(id)) openModals.push(id)
    }

    const remove = () => {
        const index = openModals.indexOf(id)
        if (index !== -1) openModals.splice(index, 1)
    }

    const isTop = () => openModals.at(-1) === id

    return { push, remove, isTop }
}
