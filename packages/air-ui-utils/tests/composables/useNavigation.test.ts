import { useNavigation } from '../../composables/useNavigation'

describe('useNavigation', () => {
    const router = { back: vi.fn(), push: vi.fn() }

    beforeEach(() => {
        router.back.mockClear()
        router.push.mockClear()
        vi.stubGlobal('useRouter', () => router)
    })

    afterEach(() => vi.unstubAllGlobals())

    it('goes back when there is browser history', () => {
        vi.spyOn(window.history, 'length', 'get').mockReturnValue(3)
        useNavigation().goBack('/home')
        expect(router.back).toHaveBeenCalledOnce()
        expect(router.push).not.toHaveBeenCalled()
    })

    it('pushes the fallback when there is no history', () => {
        vi.spyOn(window.history, 'length', 'get').mockReturnValue(1)
        useNavigation().goBack('/home')
        expect(router.push).toHaveBeenCalledWith('/home')
        expect(router.back).not.toHaveBeenCalled()
    })

    it('defaults the fallback to /', () => {
        vi.spyOn(window.history, 'length', 'get').mockReturnValue(1)
        useNavigation().goBack()
        expect(router.push).toHaveBeenCalledWith('/')
    })
})
