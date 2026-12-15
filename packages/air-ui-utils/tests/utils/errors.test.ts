import { getEnvErrorMessage } from '../../utils/errors'

describe('getEnvErrorMessage', () => {
    it('returns the dev message or the prod message depending on import.meta.dev', () => {
        const result = getEnvErrorMessage('raw details', 'Something went wrong')
        expect(result).toBe(import.meta.dev ? 'raw details' : 'Something went wrong')
    })

    it('reads the message of an Error instance', () => {
        const result = getEnvErrorMessage(new Error('boom'), 'Something went wrong')
        expect(result).toBe(import.meta.dev ? 'boom' : 'Something went wrong')
    })
})
