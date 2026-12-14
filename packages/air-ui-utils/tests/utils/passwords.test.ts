import { evaluateSecurePasswordConditions, isSecurePassword, generateSecurePassword } from '../../utils/passwords'

describe('evaluateSecurePasswordConditions', () => {
    it('flags each condition independently', () => {
        expect(evaluateSecurePasswordConditions('abc')).toEqual({
            isLongEnough: false,
            hasMixedCase: false,
            hasNumbersAndSpecialChars: false,
        })
        expect(evaluateSecurePasswordConditions('Abcdefghijkl')).toEqual({
            isLongEnough: true,
            hasMixedCase: true,
            hasNumbersAndSpecialChars: false,
        })
    })

    it('requires both a number and a special character', () => {
        expect(evaluateSecurePasswordConditions('abc1').hasNumbersAndSpecialChars).toBe(false)
        expect(evaluateSecurePasswordConditions('abc!').hasNumbersAndSpecialChars).toBe(false)
        expect(evaluateSecurePasswordConditions('abc1!').hasNumbersAndSpecialChars).toBe(true)
    })
})

describe('isSecurePassword', () => {
    it('accepts a password meeting every condition', () => {
        expect(isSecurePassword('Abcdefghij1!')).toBe(true)
    })

    it('rejects a password missing any condition', () => {
        expect(isSecurePassword('abcdefghij1!')).toBe(false) // no uppercase
        expect(isSecurePassword('Abcdefghijk!')).toBe(false) // no number
        expect(isSecurePassword('Abcdef1!')).toBe(false) // too short
    })
})

describe('generateSecurePassword', () => {
    it('generates passwords that satisfy every condition', () => {
        for (let i = 0; i < 50; i++) {
            expect(isSecurePassword(generateSecurePassword())).toBe(true)
        }
    })

    it('honours a longer length', () => {
        expect(generateSecurePassword(24)).toHaveLength(24)
    })
})
